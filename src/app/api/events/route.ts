import { NextRequest } from 'next/server';

// Mock event data - in a real application, this would come from a database
const events = [
  {
    id: 1,
    title: "Spring Festival",
    date: "2025-04-05",
    time: "9:00 AM - 3:00 PM",
    description: "Annual celebration with games, food, and family activities.",
    location: "School Grounds",
    category: "Festival"
  },
  {
    id: 2,
    title: "Parent Workshop: Digital Wellness",
    date: "2025-04-18",
    time: "6:00 PM - 8:00 PM",
    description: "Learn strategies to help children navigate technology responsibly.",
    location: "School Library",
    category: "Workshop"
  },
  {
    id: 3,
    title: "Book Fair",
    date: "2025-05-03",
    time: "10:00 AM - 12:00 PM",
    description: "Browse and purchase books to encourage summer reading.",
    location: "School Gymnasium",
    category: "Literacy"
  },
  {
    id: 4,
    title: "Grade 6 Graduation Ceremony",
    date: "2025-05-20",
    time: "2:00 PM - 4:00 PM",
    description: "Celebrate our graduating students' achievements.",
    location: "School Auditorium",
    category: "Ceremony"
  }
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get('category');
  const dateFrom = searchParams.get('from');
  const dateTo = searchParams.get('to');
  
  let filteredEvents = [...events];
  
  // Filter by category if provided
  if (categoryId) {
    filteredEvents = filteredEvents.filter(event => 
      event.category.toLowerCase() === categoryId.toLowerCase()
    );
  }
  
  // Filter by date range if provided
  if (dateFrom) {
    filteredEvents = filteredEvents.filter(event => 
      event.date >= dateFrom
    );
  }
  
  if (dateTo) {
    filteredEvents = filteredEvents.filter(event => 
      event.date <= dateTo
    );
  }
  
  // Sort by date
  filteredEvents.sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  return new Response(
    JSON.stringify({ 
      success: true,
      events: filteredEvents,
      total: filteredEvents.length
    }), 
    { 
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const { title, date, time, description } = body;
    
    if (!title || !date || !time || !description) {
      return new Response(
        JSON.stringify({ 
          error: 'Missing required fields', 
          required: ['title', 'date', 'time', 'description'] 
        }), 
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    
    // In a real implementation, you would save this to a database
    console.log('Event creation request:', { title, date, time, description });
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Event added successfully!',
        event: {
          id: events.length + 1,
          title,
          date,
          time,
          description,
          location: "To be determined",
          category: "General"
        }
      }), 
      { 
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('Event creation error:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        message: 'Something went wrong. Please try again later.' 
      }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}