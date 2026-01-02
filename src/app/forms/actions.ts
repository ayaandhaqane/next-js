'use server';

export async function submitForm(data: {
  email: string;
  firstName: string;
  lastName: string;
}) {
  // Log the email on the server
  console.log('Form submitted with email:', data.email);
  console.log('Full form data:', data);
  
  // Simulate some processing
  await new Promise((resolve) => setTimeout(resolve, 100));
}

