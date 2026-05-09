import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Logic for parsing PDF/Docx would go here
    // For MVP, we return a mock parsed resume

    return NextResponse.json({
      message: 'Resume uploaded and parsed successfully',
      data: {
        personalInfo: { name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
        experience: [],
        skills: []
      }
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
