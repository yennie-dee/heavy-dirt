import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Toaster, toast } from 'sonner';
import { BrutalButton, BrutalInput, BrutalTextarea, BrutalLabel, SectionHeader, BrutalCard } from '@/components/BrutalistUI';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
const quoteSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  address: z.string().min(5, { message: "Please provide a project address or location." }),
  details: z.string().min(10, { message: "Please describe your project in a bit more detail." }),
});
type QuoteFormValues = z.infer<typeof quoteSchema>;
export function ContactPage() {
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      details: "",
    },
  });
  const onSubmit = async (data: QuoteFormValues) => {
    try {
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      toast.success('Quote Request Sent!', {
        description: "Thanks for reaching out. Glenn will get back to you as soon as he's off the machine.",
        duration: 5000,
      });
      form.reset();
    } catch (error) {
      console.error('Failed to send quote request:', error);
      toast.error('Submission Failed', {
        description: 'Could not send your request. Please try again later.',
        duration: 5000,
      });
    }
  };
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="bg-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <SectionHeader>Get a Quote</SectionHeader>
          <p className="mt-6 max-w-3xl mx-auto text-center text-xl md:text-2xl font-medium">
            Fill out the form below and we'll get back to you with a free, no-pressure estimate for your project. The more details, the better.
          </p>
          <div className="mt-16 max-w-3xl mx-auto">
            <BrutalCard>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <BrutalLabel htmlFor="name">Full Name</BrutalLabel>
                          <FormControl>
                            <BrutalInput id="name" placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-600 font-bold" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <BrutalLabel htmlFor="email">Email Address</BrutalLabel>
                          <FormControl>
                            <BrutalInput id="email" type="email" placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-600 font-bold" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <BrutalLabel htmlFor="phone">Phone Number (Optional)</BrutalLabel>
                        <FormControl>
                          <BrutalInput id="phone" placeholder="(555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-600 font-bold" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <BrutalLabel htmlFor="address">Project Address</BrutalLabel>
                        <FormControl>
                          <BrutalInput id="address" placeholder="123 Main St, Anytown, USA" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-600 font-bold" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="details"
                    render={({ field }) => (
                      <FormItem>
                        <BrutalLabel htmlFor="details">Project Details</BrutalLabel>
                        <FormControl>
                          <BrutalTextarea id="details" placeholder="Describe the work you need done..." {...field} />
                        </FormControl>
                        <FormMessage className="text-red-600 font-bold" />
                      </FormItem>
                    )}
                  />
                  <BrutalButton type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Sending...' : 'Submit Request'}
                  </BrutalButton>
                </form>
              </Form>
            </BrutalCard>
          </div>
        </div>
      </div>
    </>
  );
}