"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useQuoteForm } from "@/hooks/use-quote-form"

export default function QuoteForm() {
  const { formData, isSubmitting, formStatus, handleInputChange, handleSelectChange, submitForm, resetForm } =
    useQuoteForm()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-xl p-8 border border-dubai-gold/20"
    >
      {formStatus?.success ? (
        <div className="text-center py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6"
          >
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </motion.div>
          <h3 className="text-2xl font-bold mb-4 text-dubai-navy">Quote Request Received!</h3>
          <p className="text-dubai-navy/70 mb-8">{formStatus.message}</p>
          <Button onClick={() => resetForm()} className="bg-dubai-gold hover:bg-dubai-darkgold text-white">
            Request Another Quote
          </Button>
        </div>
      ) : (
        <>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-dubai-navy mb-2">Request Your Free Quote</h2>
            <p className="text-dubai-navy/70">
              Fill out the form below and we'll get back to you with a personalized quote
            </p>
          </div>

          <form onSubmit={submitForm} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="customer_name" className="text-dubai-navy">
                Full Name*
              </Label>
              <Input
                id="customer_name"
                name="customer_name"
                placeholder="John Doe"
                required
                value={formData.customer_name}
                onChange={handleInputChange}
                className="border-dubai-navy/20 focus:border-dubai-gold focus:ring-dubai-gold/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="customer_email" className="text-dubai-navy">
                  Email Address*
                </Label>
                <Input
                  id="customer_email"
                  name="customer_email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={formData.customer_email}
                  onChange={handleInputChange}
                  className="border-dubai-navy/20 focus:border-dubai-gold focus:ring-dubai-gold/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer_contact1" className="text-dubai-navy">
                  Phone Number*
                </Label>
                <Input
                  id="customer_contact1"
                  name="customer_contact1"
                  placeholder="+971 XX XXX XXXX"
                  required
                  value={formData.customer_contact1}
                  onChange={handleInputChange}
                  className="border-dubai-navy/20 focus:border-dubai-gold focus:ring-dubai-gold/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="storage_type" className="text-dubai-navy">
                  Storage Type
                </Label>
                <Select
                  value={formData.storage_type}
                  onValueChange={(value) => handleSelectChange("storage_type", value)}
                >
                  <SelectTrigger id="storage_type" className="border-dubai-navy/20 focus:ring-dubai-gold/20">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Personal Storage</SelectItem>
                    <SelectItem value="business">Business Storage</SelectItem>
                    <SelectItem value="vehicle">Vehicle Storage</SelectItem>
                    <SelectItem value="document">Document Storage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="storage_size" className="text-dubai-navy">
                  Storage Size
                </Label>
                <Select
                  value={formData.storage_size}
                  onValueChange={(value) => handleSelectChange("storage_size", value)}
                >
                  <SelectTrigger id="storage_size" className="border-dubai-navy/20 focus:ring-dubai-gold/20">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small (25 sq ft)</SelectItem>
                    <SelectItem value="medium">Medium (100 sq ft)</SelectItem>
                    <SelectItem value="large">Large (200 sq ft)</SelectItem>
                    <SelectItem value="xlarge">Extra Large (300+ sq ft)</SelectItem>
                    <SelectItem value="unsure">Not Sure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {formStatus?.message && !formStatus.success && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-md">{formStatus.message}</div>
            )}

            <Button
              type="submit"
              className="w-full bg-dubai-gold hover:bg-dubai-darkgold text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <Send className="mr-2 h-5 w-5" />
                  Get My Free Quote
                </span>
              )}
            </Button>
          </form>
        </>
      )}
    </motion.div>
  )
}
