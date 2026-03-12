'use client'

import React, { useState, useEffect } from 'react'
import { Upload, Download, Mail, ChevronRight, Zap, Send, Check, Edit, Save } from 'lucide-react'

export default function CertificateGenerator() {
  const [activeStep, setActiveStep] = useState(0)
  const [csvData, setCsvData] = useState([])
  const [certificateImage, setCertificateImage] = useState(null)

  // Only NAME position now
  const [fieldPositions, setFieldPositions] = useState({
    name: { x: 50, y: 40 }
  })

  // Font size control for NAME
  const [nameFontSize, setNameFontSize] = useState(36)
  const [maxNameWidth, setMaxNameWidth] = useState(70) // percentage of canvas width

  // Email template states (replacing the simple states)
  const [emailTemplates, setEmailTemplates] = useState([])
  const [selectedTemplateId, setSelectedTemplateId] = useState('')
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false)
  const [customMailSubject, setCustomMailSubject] = useState('Your Certificate is Ready!')
  const [customMailBody, setCustomMailBody] = useState(
    'Dear {{name}},\n\nCongratulations!\n\nYour certificate is attached.\n\nBest regards,\nWrench Wise Team'
  )

  const [isGenerating, setIsGenerating] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendProgress, setSendProgress] = useState({ sent: 0, total: 0 })
  const [emailSent, setEmailSent] = useState(false)
  const [senderEmail, setSenderEmail] = useState('certificates@wrench-wise.com')
  const [senderName, setSenderName] = useState('Wrench Wise Team')

  const steps = ['Upload CSV', 'Certificate Setup', 'Email Template', 'Generate & Send']

  // Add this useEffect to fetch templates when Step 3 is active
  useEffect(() => {
    if (activeStep === 2) {
      fetchEmailTemplates()
    }
  }, [activeStep])

  // Add this useEffect to scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStep]);

  // Function to fetch email templates
  const fetchEmailTemplates = async () => {
    setIsLoadingTemplates(true)
    try {
      const response = await fetch('https://wrenchwisefinal.onrender.com//api/mail-template')
      const data = await response.json()
      
      if (data.success) {
        setEmailTemplates(data.templates)
        if (data.templates.length > 0 && !selectedTemplateId) {
          const firstTemplate = data.templates[0]
          setSelectedTemplateId(firstTemplate._id)
          setCustomMailSubject(firstTemplate.subject)
          setCustomMailBody(firstTemplate.body)
        }
      }
    } catch (error) {
      console.error('Error fetching templates:', error)
      // Fallback templates if API fails
      setEmailTemplates([
        { 
          _id: 'default1', 
          name: 'Professional Template', 
          subject: 'Your Certificate is Ready!', 
          body: 'Dear {{name}},\n\nCongratulations!\n\nYour certificate is attached.\n\nBest regards,\nWrench Wise Team' 
        },
        { 
          _id: 'default2', 
          name: 'Congratulations Template', 
          subject: 'Congratulations! Your Certificate', 
          body: 'Dear {{name}},\n\nWell done! We are proud to present your certificate.\n\nBest regards,\nWrench Wise Team' 
        }
      ])
    } finally {
      setIsLoadingTemplates(false)
    }
  }

  // Function for template selection
  const handleTemplateSelect = (templateId) => {
    setSelectedTemplateId(templateId)
    
    if (templateId === 'custom') {
      return
    }
    
    const selectedTemplate = emailTemplates.find(t => t._id === templateId)
    if (selectedTemplate) {
      setCustomMailSubject(selectedTemplate.subject)
      setCustomMailBody(selectedTemplate.body)
    }
  }

  // Function to save custom template
  const saveAsCustomTemplate = () => {
    const templateName = prompt('Enter name for your custom template:', 'My Custom Template')
    if (templateName) {
      const newTemplate = {
        _id: `custom-${Date.now()}`,
        name: templateName,
        subject: customMailSubject,
        body: customMailBody
      }
      
      setEmailTemplates(prev => [...prev, newTemplate])
      setSelectedTemplateId(newTemplate._id)
      alert('Custom template saved!')
    }
  }

  // Sample CSV data (NAME ONLY)
  const sampleCsvData = `name
John Doe
Jane Smith
Mike Johnson`

  // Step 1: CSV Upload (NAME ONLY) - simple parser for 1-column or multi-column where name exists
  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()

    reader.onload = (event) => {
      try {
        const text = String(event.target?.result || '')
        const lines = text.split('\n').filter((line) => line.trim())

        if (lines.length < 2) {
          alert('CSV must have header and at least one data row')
          return
        }

        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase())
        const requiredFields = ['name']
        const missingFields = requiredFields.filter((field) => !headers.includes(field))

        if (missingFields.length > 0) {
          alert(`Missing required field: ${missingFields.join(', ')}\n\nYour fields: ${headers.join(', ')}`)
          return
        }

        const data = lines.slice(1).map((line) => {
          const values = line.split(',').map((v) => v.trim())
          const obj = {}
          headers.forEach((h, i) => {
            obj[h] = values[i] || ''
          })
          return obj
        })

        setCsvData(data)
      } catch (error) {
        console.error('CSV parsing error:', error)
        alert('Error parsing CSV file. Please check the format.')
      }
    }

    reader.onerror = () => {
      alert('Error reading file')
    }

    reader.readAsText(file)
  }

  // Download sample CSV
  const downloadSampleCsv = () => {
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(sampleCsvData)}`)
    element.setAttribute('download', 'sample_names.csv')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  // Step 2: Certificate Image Upload
  const handleCertificateUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => setCertificateImage(event.target?.result)
    reader.readAsDataURL(file)
  }

  // Update field position
  const updateFieldPosition = (field, coordinate, value) => {
    setFieldPositions((prev) => ({
      ...prev,
      [field]: { ...prev[field], [coordinate]: value }
    }))
  }

  // Handle CSV upload click
  const triggerCsvUpload = () => {
    document.getElementById('csv-upload')?.click()
  }

  // Handle certificate upload click
  const triggerCertificateUpload = () => {
    document.getElementById('certificate-upload')?.click()
  }

  // Optimized function for dynamic font sizing
  const generateCertificateWithTemplate = (participantData) => {
    return new Promise((resolve, reject) => {
      if (!certificateImage) {
        reject(new Error('No certificate template uploaded'))
        return
      }

      const img = new Image()
      img.crossOrigin = 'anonymous'

      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Failed to get canvas context'))
          return
        }

        // Draw template
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        // Draw NAME
        const name = participantData?.name || ''
        if (name) {
          const x = (fieldPositions.name.x / 100) * canvas.width
          const y = (fieldPositions.name.y / 100) * canvas.height

          ctx.fillStyle = '#000000'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          // Calculate dynamic font size based on name length
          const maxWidth = canvas.width * (maxNameWidth / 100)
          let fontSize = nameFontSize
          
          // Optimized approach: calculate directly instead of loop
          ctx.font = `bold ${fontSize}px Arial`
          let textWidth = ctx.measureText(name).width
          
          // If text is too wide, calculate the required font size
          if (textWidth > maxWidth) {
            // Calculate scaling factor and adjust font size
            const scaleFactor = maxWidth / textWidth
            fontSize = Math.max(12, Math.floor(fontSize * scaleFactor))
            
            // Update font with new size
            ctx.font = `bold ${fontSize}px Arial`
            textWidth = ctx.measureText(name).width
          } else if (textWidth < maxWidth * 0.4 && fontSize < nameFontSize * 1.3) {
            // Optional: Increase font size for very short names
            const increasedFontSize = Math.min(nameFontSize * 1.3, fontSize + 8)
            ctx.font = `bold ${increasedFontSize}px Arial`
            const newTextWidth = ctx.measureText(name).width
            
            if (newTextWidth <= maxWidth) {
              fontSize = increasedFontSize
              textWidth = newTextWidth
            }
          }

          // Add shadow
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)'
          ctx.shadowBlur = 4
          ctx.shadowOffsetX = 2
          ctx.shadowOffsetY = 2

          // Draw the text
          ctx.fillText(name, x, y)

          // Reset shadow
          ctx.shadowColor = 'transparent'
          ctx.shadowBlur = 0
          ctx.shadowOffsetX = 0
          ctx.shadowOffsetY = 0
        }

        resolve(canvas.toDataURL('image/png'))
      }

      img.onerror = () => reject(new Error('Failed to load certificate template'))
      img.src = certificateImage
    })
  }

  // Generate certificate as Blob for email attachment
  const generateCertificateBlob = async (participantData) => {
    const certificateBase64 = await generateCertificateWithTemplate(participantData)
    const base64Image = certificateBase64.split(',')[1]
    const binaryString = atob(base64Image)
    const bytes = new Uint8Array(binaryString.length)

    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i)
    }

    return new Blob([bytes], { type: 'image/png' })
  }

  // Generate ZIP with certificates (NAME ONLY)
  const handleGenerateZip = async () => {
    if (csvData.length === 0) {
      alert('Please upload CSV data first')
      return
    }
    if (!certificateImage) {
      alert('Please upload certificate template first')
      return
    }

    setIsGenerating(true)

    try {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      const folder = zip.folder('certificates')

      for (let i = 0; i < csvData.length; i++) {
        const participant = csvData[i]
        const certificateBase64 = await generateCertificateWithTemplate(participant)
        const base64Image = certificateBase64.split(',')[1]

        const name = (participant.name || `participant_${i + 1}`).replace(/[^a-z0-9]/gi, '_').toLowerCase()
        folder.file(`${name}.png`, base64Image, { base64: true })
      }

      const blob = await zip.generateAsync({ type: 'blob' })

      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `certificates_${Date.now()}.zip`
      document.body.appendChild(a)
      a.click()

      setTimeout(() => {
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      }, 100)

      alert(`✅ Success! ${csvData.length} certificates generated and ZIP downloaded!`)
    } catch (error) {
      console.error('ZIP generation failed:', error)
      alert('Failed to generate certificates. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Send emails with certificates (still uses email from CSV if present; otherwise just logs)
  const handleSendEmails = async () => {
    if (csvData.length === 0) {
      alert('Please upload CSV data first')
      return
    }
    if (!certificateImage) {
      alert('Please upload certificate template first')
      return
    }

    setIsSending(true)
    setSendProgress({ sent: 0, total: csvData.length })
    setEmailSent(false)

    try {
      const results = []
      const errors = []

      for (let i = 0; i < csvData.length; i++) {
        const participant = csvData[i]
        
        try {
          console.log(`📤 Processing participant ${i + 1}/${csvData.length}: ${participant.name}`)
          
          // Name-only variable
          const emailBody = customMailBody.replace(/{{name}}/g, participant.name || '')

          // Generate certificate
          const certificateBase64 = await generateCertificateWithTemplate(participant)
          
          // Log certificate info
          console.log(`📎 Generated certificate for ${participant.name}, size: ${certificateBase64.length} bytes`)
          
          // Check if participant has email
          if (participant.email) {
            // Send email with certificate
            const response = await fetch('https://wrenchwisefinal.onrender.com//api/certificates/send', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                participantEmail: participant.email,
                participantName: participant.name,
                subject: customMailSubject,
                htmlContent: emailBody,
                certificateBase64: certificateBase64,
                senderEmail: senderEmail,
                senderName: senderName
              }),
            })

            const result = await response.json()

            if (result.success) {
              results.push({
                email: participant.email,
                name: participant.name,
                success: true,
                messageId: result.data?.messageId
              })
              console.log(`✅ Email sent to ${participant.email}`)
            } else {
              throw new Error(result.error || result.message)
            }
          } else {
            // No email column, just log
            console.log(`ℹ️ No email for ${participant.name}, certificate generated only`)
            results.push({
              email: null,
              name: participant.name,
              success: true,
              message: 'Certificate generated (no email sent)'
            })
          }

        } catch (error) {
          errors.push({
            email: participant.email,
            name: participant.name,
            error: error.message
          })
          console.error(`❌ Failed for ${participant.name}:`, error)
        }
        
        // Update progress
        setSendProgress({ sent: i + 1, total: csvData.length })
        
        // Add delay between emails to avoid rate limiting
        if (i < csvData.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000))
        }
      }

      // Show results summary
      const successCount = results.length
      const errorCount = errors.length
      const emailSentCount = results.filter(r => r.email).length

      if (errorCount === 0) {
        alert(`✅ Success! ${successCount} certificates processed, ${emailSentCount} emails sent!`)
        setEmailSent(true)
      } else if (successCount > 0) {
        alert(
          `⚠️ Processed ${successCount} certificates, ${errorCount} failed.\n\n` +
          `Failed:\n${errors.map(e => `• ${e.name} - ${e.error}`).join('\n')}`
        )
      } else {
        alert(`❌ All ${errorCount} certificates failed to process.`)
      }

    } catch (error) {
      console.error('💥 Email sending process failed:', error)
      alert('Failed to send emails. Please check console for details.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white border-b border-emerald-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-slate-900">Certificate Generator</h1>
          <p className="text-emerald-600 mt-2">Generate and send bulk certificates via email</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-emerald-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center flex-1">
                <button
                  onClick={() => setActiveStep(index)}
                  className={`w-12 h-12 rounded-full font-semibold flex items-center justify-center transition-all ${
                    index === activeStep
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                      : index < activeStep
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {index + 1}
                </button>
                <span className={`ml-3 text-sm font-medium ${index <= activeStep ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-4 rounded ${index < activeStep ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Step 1: CSV Upload */}
        {activeStep === 0 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Upload Participant Data</h2>

            <div className="space-y-6">
              <div
                onClick={triggerCsvUpload}
                className="border-2 border-dashed border-emerald-300 rounded-lg p-8 text-center hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                <Upload className="mx-auto text-emerald-600 mb-3" size={40} />
                <label className="cursor-pointer block">
                  <span className="text-slate-900 font-semibold text-lg block mb-1">Click to upload CSV</span>
                  <span className="text-slate-600 text-sm">or drag and drop</span>
                  <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" id="csv-upload" />
                </label>
                <p className="text-emerald-700 text-xs mt-4 bg-emerald-50 p-3 rounded">
                  <strong>Required fields:</strong> name (all lowercase)<br />
                  <strong>Optional:</strong> email (if you want to send emails)
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={downloadSampleCsv}
                  className="flex-1 border border-emerald-300 text-emerald-700 hover:bg-emerald-50 bg-transparent rounded-md px-4 py-2 font-medium transition-colors"
                >
                  Download Sample CSV
                </button>
              </div>

              {csvData.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-semibold text-slate-900 mb-4">Preview ({csvData.length} records)</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b-2 border-emerald-300 bg-emerald-100">
                          {Object.keys(csvData[0]).map((key) => (
                            <th key={key} className="px-4 py-3 text-left text-emerald-900 font-semibold capitalize">
                              {key}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {csvData.map((row, idx) => (
                          <tr key={idx} className="border-b border-slate-200 hover:bg-emerald-50 transition-colors">
                            {Object.entries(row).map(([key, val]) => (
                              <td key={key} className="px-4 py-2 text-slate-700">
                                {String(val) || '-'}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-8">
              <button
                onClick={() => {
                  if (csvData.length === 0) {
                    alert('Please upload CSV with data first')
                    return
                  }
                  setActiveStep(1)
                }}
                className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:shadow-lg transition-shadow rounded-md px-6 py-2 font-medium flex items-center"
              >
                Next: Upload Certificate <ChevronRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Certificate Setup */}
        {activeStep === 1 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Setup Certificate</h2>

            <div className="grid grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div
                  onClick={triggerCertificateUpload}
                  className="border-2 border-dashed border-emerald-300 rounded-lg p-6 text-center hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <Upload className="mx-auto text-emerald-600 mb-3" size={28} />
                  <label className="cursor-pointer">
                    <span className="text-slate-700 font-medium text-sm block">Upload Certificate Template</span>
                    <span className="text-slate-500 text-xs block mt-1">JPG, JPEG, PNG</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={handleCertificateUpload}
                      className="hidden"
                      id="certificate-upload"
                    />
                  </label>
                </div>

                {certificateImage && <p className="text-xs text-emerald-600 text-center">✓ Template uploaded successfully</p>}

                {certificateImage && (
                  <div className="mt-2">
                    <h3 className="font-semibold text-slate-900 mb-4">Preview with Name Placement</h3>
                    <div className="relative w-full h-80 bg-slate-100 rounded-lg overflow-hidden border border-slate-300">
                      <img src={certificateImage} alt="Certificate Template" className="w-full h-full object-contain" />

                      {/* Only NAME marker */}
                      <div
                        className="absolute bg-cyan-400/70 border-2 border-cyan-600 rounded px-2 py-1 text-xs font-semibold text-cyan-900 pointer-events-none"
                        style={{
                          left: `${fieldPositions.name.x}%`,
                          top: `${fieldPositions.name.y}%`,
                          transform: 'translate(-50%, -50%)',
                          minWidth: '80px',
                          textAlign: 'center'
                        }}
                      >
                        name
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Blue box shows where the name will appear on each certificate</p>
                  </div>
                )}
              </div>

              {/* Right Column: Controls */}
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900">Name placement</h3>
                <p className="text-sm text-slate-600 mb-3">Adjust where the name appears (percentage from top-left)</p>

                {/* X/Y */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Name</label>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-xs text-slate-600">X: {fieldPositions.name.x}%</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={fieldPositions.name.x}
                        onChange={(e) => updateFieldPosition('name', 'x', parseInt(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-slate-600">Y: {fieldPositions.name.y}%</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={fieldPositions.name.y}
                        onChange={(e) => updateFieldPosition('name', 'y', parseInt(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Font size */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Name Font Size: {nameFontSize}px</label>
                  <input
                    type="range"
                    min="10"
                    max="160"
                    value={nameFontSize}
                    onChange={(e) => setNameFontSize(parseInt(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>

                {/* Maximum width control */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Maximum Name Width: {maxNameWidth}% of certificate
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={maxNameWidth}
                    onChange={(e) => setMaxNameWidth(parseInt(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setActiveStep(0)}
                className="border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-md px-4 py-2 font-medium transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => {
                  if (!certificateImage) {
                    alert('Please upload certificate template first')
                    return
                  }
                  setActiveStep(2)
                }}
                disabled={!certificateImage}
                className={`bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-md px-6 py-2 font-medium flex items-center ${
                  !certificateImage ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Next: Email Template <ChevronRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Email Template (Updated with fetching functionality) */}
        {activeStep === 2 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Email Template</h2>

            <div className="space-y-6">
              {/* Template Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-3">Select Template</label>
                
                {isLoadingTemplates ? (
                  <div className="flex items-center justify-center p-4 border border-emerald-300 rounded-lg">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-emerald-600 mr-2"></div>
                    <span className="text-slate-600">Loading templates...</span>
                  </div>
                ) : (
                  <>
                    <select
                      value={selectedTemplateId}
                      onChange={(e) => handleTemplateSelect(e.target.value)}
                      className="w-full border border-emerald-300 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-600 mb-3"
                    >
                      <option value="">-- Select a template --</option>
                      {emailTemplates.map((template) => (
                        <option key={template._id} value={template._id}>
                          {template.name}
                        </option>
                      ))}
                      <option value="custom">+ Create Custom Template</option>
                    </select>

                    {selectedTemplateId && selectedTemplateId.startsWith('custom-') && (
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                          Custom Template
                        </span>
                        <button
                          onClick={saveAsCustomTemplate}
                          className="text-sm text-emerald-600 hover:text-emerald-800 flex items-center gap-1"
                        >
                          <Save size={14} /> Save
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Sender Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-900">Sender Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Sender Email</label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full border border-emerald-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
                      placeholder="certificates@your-company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Sender Name</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full border border-emerald-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
                      placeholder="Your Company Team"
                    />
                  </div>
                </div>
              </div>

              {/* Email Subject */}
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-900">Email Subject</label>
                <input
                  type="text"
                  value={customMailSubject}
                  onChange={(e) => setCustomMailSubject(e.target.value)}
                  className="w-full border border-emerald-300 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Email Body */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-900">Email Body</label>
                  {selectedTemplateId && (
                    <button
                      onClick={() => {
                        if (selectedTemplateId === 'custom') {
                          saveAsCustomTemplate()
                        } else if (selectedTemplateId.startsWith('custom-')) {
                          alert('Custom template updated!')
                        }
                      }}
                      className="text-sm text-emerald-600 hover:text-emerald-800 flex items-center gap-1"
                    >
                      <Edit size={14} /> Customize
                    </button>
                  )}
                </div>
                <textarea
                  value={customMailBody}
                  onChange={(e) => setCustomMailBody(e.target.value)}
                  rows={6}
                  className="w-full border border-emerald-300 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-600 font-mono text-sm"
                />
                <div className="flex items-start gap-2">
                  <Mail className="text-emerald-600 mt-0.5" size={16} />
                  <p className="text-xs text-slate-600">
                    Use variable: <code className="bg-emerald-50 px-1 py-0.5 rounded">{'{{name}}'}</code>
                    {csvData[0]?.email && (
                      <>
                        , <code className="bg-emerald-50 px-1 py-0.5 rounded">{'{{email}}'}</code>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Preview Section */}
              {selectedTemplateId && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">Preview</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <div className="font-medium text-slate-700 mb-2">Subject: {customMailSubject}</div>
                    <div className="bg-white p-4 rounded border shadow-sm overflow-auto max-h-96">
                      <div 
                        className="email-preview-container"
                        dangerouslySetInnerHTML={{
                          __html: customMailBody
                            .replace(/{{name}}/g, '<strong>John Doe</strong>')
                            .replace(/{{email}}/g, csvData[0]?.email || 'john@example.com')
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setActiveStep(1)}
                className="border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-md px-4 py-2 font-medium transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setActiveStep(3)}
                className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-md px-6 py-2 font-medium flex items-center"
              >
                Next: Generate & Send <ChevronRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Generate & Send */}
        {activeStep === 3 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Generate & Send Certificates</h2>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-6">
              <div className="flex items-start gap-3">
                <Zap className="text-emerald-600 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-emerald-900">Ready to Generate & Send</h3>
                  <p className="text-emerald-700 text-sm mt-1">{csvData.length} certificates will be generated.</p>
                  <p className="text-emerald-600 text-xs mt-1">
                    Names will automatically scale to fit within {maxNameWidth}% of certificate width.
                  </p>
                </div>
              </div>
            </div>

            {isSending && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-600"></div>
                  <span className="font-medium text-blue-800">Processing...</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">Progress:</span>
                    <span className="font-semibold text-blue-800">
                      {sendProgress.sent} of {sendProgress.total} certificates processed
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(sendProgress.sent / sendProgress.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {emailSent && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <Check className="text-green-600" size={20} />
                  <div>
                    <h4 className="font-semibold text-green-800">Done!</h4>
                    <p className="text-green-700 text-sm mt-1">Processed all {csvData.length} certificates.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleGenerateZip}
                disabled={isGenerating || isSending}
                className={`bg-gradient-to-r from-emerald-600 to-cyan-600 text-white py-6 text-lg font-semibold rounded-md hover:shadow-lg transition-shadow flex items-center justify-center ${
                  isGenerating || isSending ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Download size={20} className="mr-2" />
                    Generate & Download ZIP
                  </>
                )}
              </button>

              <button
                onClick={handleSendEmails}
                disabled={isGenerating || isSending}
                className={`bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-6 text-lg font-semibold rounded-md hover:shadow-lg transition-shadow flex items-center justify-center ${
                  isGenerating || isSending ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSending ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Send size={20} className="mr-2" />
                    Generate & Send Emails
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => setActiveStep(2)}
              className="w-full border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-md px-4 py-2 font-medium transition-colors mt-4"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  )
}