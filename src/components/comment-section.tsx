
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
import { GlassCard } from "@/components/ui/glass-card"
import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  comment: z.string().min(1, "Comment is required"),
})

const comments = [
    {
      author: 'Jane Doe',
      date: 'July 21, 2024',
      text: 'Great article! Really insightful look into the future of healthcare.',
      avatar: 'https://placehold.co/40x40.png',
      avatarFallback: 'JD'
    },
    {
      author: 'John Smith',
      date: 'July 22, 2024',
      text: 'I agree, the potential for AI in this field is incredible. It will be interesting to see how it develops.',
      avatar: 'https://placehold.co/40x40.png',
      avatarFallback: 'JS'
    },
  ];

export function CommentSection() {
    const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      comment: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
        title: "Comment Submitted!",
        description: "Your comment is awaiting moderation.",
      })
      form.reset();
  }

  return (
    <section id="comments" className="w-full py-16 mt-12 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-8">Comments</h2>
        
        <div className="space-y-8 mb-12">
            {comments.map((comment, index) => (
                <div key={index} className="flex items-start space-x-4">
                    <Avatar>
                        <AvatarImage src={comment.avatar} alt={comment.author}/>
                        <AvatarFallback>{comment.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center space-x-2">
                            <p className="font-semibold text-foreground">{comment.author}</p>
                            <p className="text-sm text-muted-foreground">{comment.date}</p>
                        </div>
                        <p className="text-muted-foreground mt-1">{comment.text}</p>
                    </div>
                </div>
            ))}
        </div>

        <GlassCard className="p-8 md:p-12">
            <h3 className="text-2xl font-bold text-foreground mb-6">Leave a Reply</h3>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name *</FormLabel>
                            <FormControl>
                            <Input placeholder="Your Name" {...field} />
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
                </div>

                <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Your Comment *</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Write your comment here..." {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                
                <div>
                    <Button type="submit">Post Comment</Button>
                </div>
            </form>
            </Form>
        </GlassCard>
      </div>
    </section>
  )
}