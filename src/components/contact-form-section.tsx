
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
import { GlassCard } from "@/components/ui/glass-card"
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  position: z.string().min(1, "Position is required"),
  hospitalName: z.string().min(1, "Hospital name is required"),
})

export function ContactFormSection() {
    const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      position: "",
      hospitalName: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
        title: "Form Submitted!",
        description: "We've received your information and will be in touch shortly.",
      })
      form.reset();
  }

  return (
    <section id="contact-form" className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-8 md:p-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-foreground">Hubungi Kami</h2>
                <p className="text-muted-foreground mt-2">Silahkan isi data kontak anda dengan benar, agar bisa kami hubungi kembali</p>
            </div>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                            <Input placeholder="First" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                            <Input placeholder="Last" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                        <Input placeholder="+62 852-9611-3088" {...field} />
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
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="position"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Position *</FormLabel>
                        <FormControl>
                        <Input placeholder="Your position" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="hospitalName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Hospital Name *</FormLabel>
                        <FormControl>
                        <Input placeholder="Hospital name" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                
                <div className="text-center">
                    <Button type="submit" size="lg">Submit</Button>
                </div>
            </form>
            </Form>
        </GlassCard>
      </div>
    </section>
  )
}
