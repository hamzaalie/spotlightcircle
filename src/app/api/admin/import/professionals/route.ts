import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';
import { z } from 'zod';

// Route segment config - increase limits for large CSV imports
export const maxDuration = 60; // 60 seconds timeout
export const dynamic = 'force-dynamic';

// Default placeholder names for missing fields
const FALLBACK_FIRST_NAMES = [
  'James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Christopher',
  'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen',
  'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth',
  'Nancy', 'Betty', 'Margaret', 'Sandra', 'Ashley', 'Dorothy', 'Kimberly', 'Emily', 'Donna', 'Michelle'
];

const FALLBACK_LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'
];

const FALLBACK_PROFESSIONS = [
  'Consultant', 'Professional', 'Specialist', 'Advisor', 'Expert', 'Associate', 'Manager', 'Director'
];

const FALLBACK_CITIES = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'San Diego', 'Dallas', 'Austin'];
const FALLBACK_STATES = ['NY', 'CA', 'IL', 'TX', 'AZ', 'FL', 'GA', 'NC'];

// Get random item from array
function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate a random 5-digit zip code
function generateRandomZip(): string {
  return String(Math.floor(10000 + Math.random() * 89999));
}

// Generate placeholder email if missing
function generatePlaceholderEmail(firstName: string, lastName: string): string {
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 1000);
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${timestamp}${randomNum}@placeholder.local`;
}

// Validation schema for CSV row - more lenient
const professionalSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  company: z.string().optional(),
  profession: z.string().min(1),
  subProfession: z.string().optional(),
  title: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  street: z.string().optional(),
  city: z.string().min(1),
  state: z.string().optional(),
  zipCode: z.string().min(5),
  country: z.string().default('US'),
  subCategory: z.string().optional(),
});

interface ImportResult {
  success: boolean;
  email: string;
  name: string;
  error?: string;
  note?: string;
  autoFilled?: string[];
}

/**
 * POST /api/admin/import/professionals
 * Import professionals from CSV file
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    // Check admin access
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    });

    if (user?.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    // Parse CSV data from request
    const { professionals } = await req.json();

    if (!Array.isArray(professionals) || professionals.length === 0) {
      return NextResponse.json(
        { error: 'No professionals data provided' },
        { status: 400 }
      );
    }

    const results: ImportResult[] = [];
    let successCount = 0;
    let failureCount = 0;

    // Process each professional
    for (const prof of professionals) {
      try {
        // Track which fields were auto-filled
        const autoFilledFields: string[] = [];

        // Apply fallbacks for missing required fields
        const firstName = prof.firstName?.trim() || (() => {
          autoFilledFields.push('firstName');
          return getRandomItem(FALLBACK_FIRST_NAMES);
        })();
        
        const lastName = prof.lastName?.trim() || (() => {
          autoFilledFields.push('lastName');
          return getRandomItem(FALLBACK_LAST_NAMES);
        })();
        
        const profession = prof.profession?.trim() || (() => {
          autoFilledFields.push('profession');
          return getRandomItem(FALLBACK_PROFESSIONS);
        })();
        
        const city = prof.city?.trim() || (() => {
          autoFilledFields.push('city');
          return getRandomItem(FALLBACK_CITIES);
        })();
        
        const state = prof.state?.trim() || (() => {
          autoFilledFields.push('state');
          return getRandomItem(FALLBACK_STATES);
        })();
        
        const zipCode = prof.zipCode?.trim() && prof.zipCode.trim().length >= 5 
          ? prof.zipCode.trim() 
          : (() => {
            autoFilledFields.push('zipCode');
            return generateRandomZip();
          })();
        
        // Handle email - generate placeholder if missing or invalid
        let email = prof.email?.trim();
        if (!email || !email.includes('@')) {
          autoFilledFields.push('email');
          email = generatePlaceholderEmail(firstName, lastName);
        }

        // Clean up website - empty string if invalid
        let website = prof.website?.trim() || '';
        if (website && !website.startsWith('http')) {
          website = website.includes('.') ? `https://${website}` : '';
        }
        try {
          if (website) new URL(website);
        } catch {
          website = '';
        }

        // Validate data with fallbacks applied
        const validated = professionalSchema.parse({
          email,
          firstName,
          lastName,
          company: prof.company?.trim() || '',
          profession,
          subProfession: prof.subProfession?.trim() || '',
          title: prof.title?.trim() || '',
          phone: prof.phone?.trim() || '',
          website,
          street: prof.street?.trim() || '',
          city,
          state,
          zipCode,
          country: prof.country?.trim() || 'US',
          subCategory: prof.subCategory?.trim() || '',
        });

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
          where: { email: validated.email },
        });

        if (existingUser) {
          // Update existing profile and ensure user is flagged as imported
          await prisma.$transaction([
            prisma.profile.updateMany({
              where: { userId: existingUser.id },
              data: {
                firstName: validated.firstName,
                lastName: validated.lastName,
                ...(validated.company ? { companyName: validated.company } : {}),
                profession: validated.profession,     // Overwrite with correct profession
                ...(validated.subProfession ? { subProfession: validated.subProfession } : {}),
                ...(validated.phone ? { phone: validated.phone } : {}),
                ...(validated.website ? { website: validated.website } : {}),
                ...(validated.street ? { street: validated.street } : {}),
                city: validated.city,
                ...(validated.state ? { state: validated.state } : {}),
                zipCode: validated.zipCode,
              }
            }),
            prisma.user.update({
              where: { id: existingUser.id },
              data: { isImported: true }
            })
          ]);

          results.push({
            success: true,
            email: validated.email,
            name: `${validated.firstName} ${validated.lastName}`,
            note: 'Updated existing profile',
            ...(autoFilledFields.length > 0 && {
              autoFilled: autoFilledFields,
            }),
          });
          successCount++;
          continue;
        }

        // Generate default password (user will need to reset)
        const defaultPassword = await hashPassword('Welcome2024!');

        // Generate unique referral slug
        const baseSlug = `${validated.firstName}-${validated.lastName}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
        
        let referralSlug = baseSlug;
        let slugExists = await prisma.profile.findUnique({
          where: { referralSlug },
        });
        
        let counter = 1;
        while (slugExists) {
          referralSlug = `${baseSlug}-${counter}`;
          slugExists = await prisma.profile.findUnique({
            where: { referralSlug },
          });
          counter++;
        }

        // Find matching category
        let categoryId = null;
        if (validated.subCategory) {
          const category = await prisma.category.findFirst({
            where: {
              name: {
                contains: validated.subCategory,
                mode: 'insensitive',
              },
              isActive: true,
            },
          });
          categoryId = category?.id || null;
        }

        // Create user and profile in a transaction
        await prisma.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              email: validated.email,
              password: defaultPassword,
              isImported: true,
              role: 'PROFESSIONAL',
              profile: {
                create: {
                  firstName: validated.firstName,
                  lastName: validated.lastName,
                  companyName: validated.company || null,
                  profession: validated.profession,
                  subProfession: validated.subProfession || null,
                  categoryId,
                  phone: validated.phone || null,
                  website: validated.website || null,
                  street: validated.street || null,
                  city: validated.city,
                  state: validated.state || null,
                  zipCode: validated.zipCode,
                  referralSlug,
                  services: [],
                },
              },
            },
          });

          // Create analytics record
          await tx.userAnalytics.create({
            data: {
              userId: user.id,
            },
          });
        });

        results.push({
          success: true,
          email: validated.email,
          name: `${validated.firstName} ${validated.lastName}`,
          ...(autoFilledFields.length > 0 && {
            note: `Auto-filled: ${autoFilledFields.join(', ')}`,
            autoFilled: autoFilledFields,
          }),
        });
        successCount++;

      } catch (error) {
        console.error('Error importing professional:', error);
        
        const email = prof.email?.trim() || 'unknown';
        const name = `${prof.firstName || ''} ${prof.lastName || ''}`.trim() || 'Unknown';
        
        // Provide user-friendly error messages
        let errorMessage = 'Import failed';
        if (error instanceof z.ZodError) {
          const issues = error.issues.map(issue => {
            if (issue.path.includes('email')) return 'Invalid email address';
            if (issue.path.includes('firstName')) return 'First name is required';
            if (issue.path.includes('lastName')) return 'Last name is required';
            if (issue.path.includes('profession')) return 'Profession is required';
            if (issue.path.includes('city')) return 'City is required';
            if (issue.path.includes('zipCode')) return 'Valid zip code is required';
            return issue.message;
          });
          errorMessage = issues[0] || 'Invalid data format';
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }
        
        results.push({
          success: false,
          email,
          name,
          error: errorMessage,
        });
        failureCount++;
      }
    }

    return NextResponse.json({
      success: true,
      summary: {
        total: professionals.length,
        successful: successCount,
        failed: failureCount,
      },
      results,
    });

  } catch (error) {
    console.error('Error in CSV import:', error);
    
    // Handle specific error types
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to import professionals', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
