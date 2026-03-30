"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileSpreadsheet, CheckCircle, XCircle, Loader2, Download, AlertCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import Papa from "papaparse"

interface ParsedProfessional {
  Email: string
  "First Name": string
  "Last Name": string
  Company?: string
  Profession?: string
  "Sub Profession"?: string
  Title?: string
  Phone?: string
  Website?: string
  Street?: string
  City: string
  State?: string
  "Zip Code": string
  Country?: string
  "Sub Category"?: string
}

interface ImportResult {
  success: boolean
  email: string
  name: string
  error?: string
  note?: string
  autoFilled?: string[]
}

interface ImportSummary {
  total: number
  successful: number
  failed: number
}

export default function CSVImportClient() {
  const [file, setFile] = useState<File | null>(null)
  const [importing, setImporting] = useState(false)
  const [results, setResults] = useState<ImportResult[] | null>(null)
  const [summary, setSummary] = useState<ImportSummary | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<ParsedProfessional[] | null>(null)
  const [progress, setProgress] = useState(0)
  const [currentBatch, setCurrentBatch] = useState(0)
  const [totalBatches, setTotalBatches] = useState(0)
  const [processedCount, setProcessedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setError(null)
      setResults(null)
      setSummary(null)
      
      // Preview first 5 rows
      Papa.parse(selectedFile, {
        header: true,
        preview: 5,
        complete: (result) => {
          setPreview(result.data as ParsedProfessional[])
        },
        error: (error) => {
          setError(`Failed to parse CSV: ${error.message}`)
        },
      })
    }
  }

  const handleImport = async () => {
    if (!file) return

    setImporting(true)
    setError(null)
    setResults(null)
    setSummary(null)
    setProgress(0)
    setProcessedCount(0)

    try {
      // Parse entire CSV
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: async (result) => {
          try {
            const professionals = result.data as ParsedProfessional[]

            if (professionals.length === 0) {
              setError('No data found in CSV file')
              setImporting(false)
              return
            }

            // Transform CSV data to API format (map CSV columns to camelCase)
            const transformedProfessionals = professionals.map(p => ({
              email: p.Email,
              firstName: p["First Name"],
              lastName: p["Last Name"],
              company: p.Company,
              profession: p.Profession || p.Title || 'Professional',
              subProfession: p["Sub Profession"],
              title: p.Title,
              phone: p.Phone,
              website: p.Website,
              street: p.Street,
              city: p.City,
              state: p.State,
              zipCode: p["Zip Code"],
              country: p.Country || 'US',
              subCategory: p["Sub Category"],
            }))

            setTotalCount(transformedProfessionals.length)

            // Process in batches of 50 to avoid timeouts and memory issues
            const BATCH_SIZE = 50
            const batches: any[][] = []
            
            for (let i = 0; i < transformedProfessionals.length; i += BATCH_SIZE) {
              batches.push(transformedProfessionals.slice(i, i + BATCH_SIZE))
            }

            setTotalBatches(batches.length)

            let allResults: ImportResult[] = []
            let successCount = 0
            let failureCount = 0

            // Process each batch sequentially
            for (let i = 0; i < batches.length; i++) {
              setCurrentBatch(i + 1)
              
              try {
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 120000) // 2 minute timeout per batch

                const response = await fetch('/api/admin/import/professionals', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({ professionals: batches[i] }),
                  signal: controller.signal,
                })

                clearTimeout(timeoutId)

                if (!response.ok) {
                  const errorText = await response.text()
                  let errorData
                  try {
                    errorData = JSON.parse(errorText)
                  } catch {
                    errorData = { error: errorText || `HTTP ${response.status}` }
                  }
                  throw new Error(errorData.error || 'Batch import failed')
                }

                const data = await response.json()

                // Accumulate results
                allResults = [...allResults, ...data.results]
                successCount += data.summary.successful
                failureCount += data.summary.failed

                // Update progress
                const processed = (i + 1) * BATCH_SIZE
                setProcessedCount(Math.min(processed, professionals.length))
                setProgress(Math.round((processed / professionals.length) * 100))

              } catch (batchError) {
                console.error(`Error in batch ${i + 1}:`, batchError)
                // Continue with next batch even if one fails
                const batchResults: ImportResult[] = batches[i].map((prof: any) => ({
                  success: false,
                  email: prof.email || 'unknown',
                  name: `${prof.firstName || ''} ${prof.lastName || ''}`.trim() || 'Unknown',
                  error: batchError instanceof Error ? batchError.message : 'Batch processing failed'
                }))
                allResults = [...allResults, ...batchResults]
                failureCount += batches[i].length

                // Update progress even on error
                const processed = (i + 1) * BATCH_SIZE
                setProcessedCount(Math.min(processed, professionals.length))
                setProgress(Math.round((processed / professionals.length) * 100))
              }
            }

            // Set final results
            setSummary({
              total: professionals.length,
              successful: successCount,
              failed: failureCount,
            })
            setResults(allResults)
            setProgress(100)
            setProcessedCount(professionals.length)

          } catch (err) {
            console.error('Import error:', err)
            setError(err instanceof Error ? err.message : 'Failed to import professionals')
          } finally {
            setImporting(false)
          }
        },
        error: (error) => {
          setError(`Failed to parse CSV: ${error.message}`)
          setImporting(false)
        },
      })
    } catch (err) {
      console.error('Error:', err)
      setError(err instanceof Error ? err.message : 'An error occurred')
      setImporting(false)
    }
  }

  const downloadTemplate = () => {
    const template = [
      ['Company', 'Email', 'Street', 'City', 'State', 'Zip Code', 'Country', 'Phone', 'Website', 'Sub Category', 'First Name', 'Last Name', 'Profession', 'Sub Profession', 'Title'],
      ['Acme Corp', 'john.doe@example.com', '123 Main St', 'New York', 'NY', '10001', 'US', '(555) 123-4567', 'https://example.com', 'Real Estate', 'John', 'Doe', 'Realtor', 'Commercial Realtor', 'Senior Agent'],
    ]

    const csv = template.map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'professionals-import-template.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const reset = () => {
    setFile(null)
    setResults(null)
    setSummary(null)
    setError(null)
    setPreview(null)
    setProgress(0)
    setCurrentBatch(0)
    setTotalBatches(0)
    setProcessedCount(0)
    setTotalCount(0)
  }

  return (
    <div className="space-y-6">
      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5" />
            CSV Import Instructions
          </CardTitle>
          <CardDescription>
            Import multiple professionals at once using a CSV file
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 text-sm text-gray-700">
            <p className="font-medium">Required CSV Columns:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Email</strong> - Professional's email address (must be unique)</li>
              <li><strong>First Name</strong> - First name</li>
              <li><strong>Last Name</strong> - Last name</li>
              <li><strong>Profession</strong> - Profession (e.g. Realtor, Dentist, Veterinarian). Also matches related terms (e.g. &quot;Dentist&quot; will also match &quot;Dental&quot;)</li>
              <li><strong>City</strong> - City</li>
              <li><strong>Zip Code</strong> - Postal code (5 digits minimum)</li>
            </ul>
            
            <p className="font-medium mt-4">Optional Columns (include when available):</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Company</strong> - Company or practice name (e.g. &quot;Smile Dental Care&quot;, &quot;Prime Realty Group&quot;)</li>
              <li><strong>Sub Profession</strong> - Specialty within the profession (e.g. Periodontist, Orthodontist, Endodontist, Cosmetic Dentist under Dentist; Commercial Realtor under Realtor)</li>
              <li><strong>Title</strong> - Job title or designation (e.g. Senior Agent, Dr., Managing Partner)</li>
              <li><strong>Phone</strong> - Phone number in any format (e.g. (555) 123-4567)</li>
              <li><strong>Website</strong> - Website URL (e.g. https://example.com). Will auto-add https:// if missing</li>
              <li><strong>Street</strong> - Street address (e.g. 123 Main St). Used for precise map location</li>
              <li><strong>State</strong> - State code (2-letter, e.g. NY, CA, TX)</li>
              <li><strong>Country</strong> - Country code (default: US)</li>
              <li><strong>Sub Category</strong> - Professional category for grouping (e.g. Real Estate, Legal, Financial)</li>
            </ul>

            <Alert className="mt-3 border-amber-200 bg-amber-50">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-800">
                <strong>Tip:</strong> The more optional fields you include, the better the professional's profile will be. 
                Street address, phone, website, and sub profession are especially valuable for helping clients find the right professional.
              </AlertDescription>
            </Alert>
          </div>

          <Alert className="border-blue-200 bg-blue-50">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>Auto-fill enabled:</strong> Missing required fields (name, profession, city, zip code, email) will be 
              automatically filled with placeholder values to ensure all records are imported successfully.
            </AlertDescription>
          </Alert>

          <Alert className="border-green-200 bg-green-50">
            <AlertCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>No emails sent:</strong> Imported professionals will <strong>not</strong> receive any notification or sign-up email. 
              Their accounts are created silently with a default password. You can send separate introduction emails at your discretion.
            </AlertDescription>
          </Alert>

          <Button onClick={downloadTemplate} variant="outline" className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download CSV Template
          </Button>
        </CardContent>
      </Card>

      {/* File Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Upload CSV File</CardTitle>
          <CardDescription>
            Select a CSV file containing professional data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-teal-500 transition-colors">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
              id="csv-upload"
              disabled={importing}
            />
            <label htmlFor="csv-upload" className="cursor-pointer">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm font-medium text-gray-900 mb-1">
                {file ? file.name : 'Click to upload CSV file'}
              </p>
              <p className="text-xs text-gray-500">
                or drag and drop
              </p>
            </label>
          </div>

          {file && !importing && !results && (
            <div className="flex gap-3">
              <Button onClick={handleImport} className="flex-1 bg-brand-teal-600 hover:bg-brand-teal-700">
                <Upload className="h-4 w-4 mr-2" />
                Import Professionals
              </Button>
              <Button onClick={reset} variant="outline">
                Cancel
              </Button>
            </div>
          )}

          {importing && (
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin text-brand-teal-600" />
                  <span className="text-gray-600">
                    Importing professionals... Batch {currentBatch} of {totalBatches}
                  </span>
                </div>
                <span className="text-gray-600 font-medium">
                  {processedCount} / {totalCount}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-gray-500 text-center">
                Processing in batches of 50. Please don't close this page.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview */}
      {preview && preview.length > 0 && !results && (
        <Card>
          <CardHeader>
            <CardTitle>Data Preview</CardTitle>
            <CardDescription>
              First {preview.length} rows from your CSV file
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500 font-medium">
                    <th className="text-left p-2">First Name</th>
                    <th className="text-left p-2">Last Name</th>
                    <th className="text-left p-2">Email</th>
                    <th className="text-left p-2">Company</th>
                    <th className="text-left p-2">Profession</th>
                    <th className="text-left p-2">Sub Profession</th>
                    <th className="text-left p-2">Title</th>
                    <th className="text-left p-2">Phone</th>
                    <th className="text-left p-2">Website</th>
                    <th className="text-left p-2">Street</th>
                    <th className="text-left p-2">City</th>
                    <th className="text-left p-2">State</th>
                    <th className="text-left p-2">Zip Code</th>
                    <th className="text-left p-2">Country</th>
                    <th className="text-left p-2">Sub Category</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="p-2 font-medium whitespace-nowrap">{row["First Name"] || '-'}</td>
                      <td className="p-2 font-medium whitespace-nowrap">{row["Last Name"] || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Email || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Company || '-'}</td>
                      <td className="p-2 whitespace-nowrap">{row.Profession || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row["Sub Profession"] || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Title || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Phone || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap truncate max-w-[150px]">{row.Website || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Street || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.City || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.State || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row["Zip Code"] || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row.Country || '-'}</td>
                      <td className="p-2 text-gray-600 whitespace-nowrap">{row["Sub Category"] || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Results Summary */}
      {summary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Import Complete
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{summary.total}</div>
                <div className="text-sm text-gray-600">Total Records</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{summary.successful}</div>
                <div className="text-sm text-green-700">Successful</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{summary.failed}</div>
                <div className="text-sm text-red-700">Failed</div>
              </div>
            </div>

            {results && results.filter(r => r.autoFilled?.length).length > 0 && (
              <Alert className="mb-4 border-amber-200 bg-amber-50">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  <strong>{results.filter(r => r.autoFilled?.length).length}</strong> records had missing fields that were auto-filled with placeholder values.
                  You may want to review and update these profiles.
                </AlertDescription>
              </Alert>
            )}

            <Button onClick={reset} className="w-full">
              Import Another File
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Detailed Results */}
      {results && results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Import Details</CardTitle>
            <CardDescription>
              Individual results for each professional
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {results.map((result, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    result.success 
                      ? result.autoFilled?.length 
                        ? 'bg-amber-50 border border-amber-200' 
                        : 'bg-green-50 border border-green-200' 
                      : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {result.success ? (
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${result.autoFilled?.length ? 'text-amber-600' : 'text-green-600'}`} />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-medium text-sm">{result.name}</p>
                      <p className="text-xs text-gray-600">{result.email}</p>
                      {result.note && (
                        <p className="text-xs text-amber-600 mt-0.5">⚠️ {result.note}</p>
                      )}
                    </div>
                  </div>
                  {result.error && (
                    <span className="text-xs text-red-600">{result.error}</span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
