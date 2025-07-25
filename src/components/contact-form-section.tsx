
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Mail, Phone } from "lucide-react"

const formSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  company: z.string().min(1, "Company is required"),
  inquiry: z.string().min(1, "Inquiry is required"),
  budget: z.string().min(1, "Budget is required"),
  message: z.string().min(1, "Message is required"),
})

export function ContactFormSection() {
    const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      inquiry: "",
      budget: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
        title: "Message Sent!",
        description: "We've received your inquiry and will be in touch shortly.",
      })
      form.reset();
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-white/20 p-8 rounded-lg text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-secondary" />
                <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-white/90">contact@paperlesshospital.id</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <Phone className="w-6 h-6 text-secondary" />
                <div>
                    <p className="font-semibold">Whatsapp</p>
                    <p className="text-white/90">+6285296113088 (chat only)</p>
                </div>
            </div>
        </div>
        <p className="text-white/90 mb-8">
            Tell us what you need by filling out the form below, and our expert solutions team will get back to you within 1-24 working hours. We're excited to help turn your vision into reality!
        </p>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-white">Full Name</FormLabel>
                        <FormControl>
                        <Input placeholder="Enter name" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/70" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-white">Email</FormLabel>
                        <FormControl>
                        <Input placeholder="Enter work email" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/70" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-white">Phone Number</FormLabel>
                        <FormControl>
                        <Input placeholder="Enter phone number" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/70" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-white">Company</FormLabel>
                        <FormControl>
                        <Input placeholder="Enter company" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/70" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <FormField
                control={form.control}
                name="inquiry"
                render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-white">Inquiry</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger className="bg-white/10 border-white/30 text-white placeholder:text-white/70">
                        <SelectValue placeholder="Select inquiry" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="demo">Request a Demo</SelectItem>
                        <SelectItem value="pricing">Pricing Information</SelectItem>
                        <SelectItem value="support">Technical Support</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
             <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-white">Budget</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger className="bg-white/10 border-white/30 text-white placeholder:text-white/70">
                        <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="<10k">&lt; $10,000</SelectItem>
                        <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                        <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                        <SelectItem value=">100k">$100,000+</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-white">Message</FormLabel>
                    <FormControl>
                    <Textarea placeholder="Enter Message" {...field} rows={4} className="bg-white/10 border-white/30 text-white placeholder:text-white/70" />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            
            <div>
                <Button type="submit" size="lg" className="w-full glass-button bg-secondary hover:bg-secondary/80 text-white">Send Message</Button>
            </div>
        </form>
        </Form>
    </div>
  )
}
