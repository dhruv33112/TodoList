import { connectDB } from "@/lib/connectDB";
import task from "@/models/task";

export async function GET(){
    await connectDB();
    const tasks = await task.find().sort({createdAt: -1});
    return Response.json(tasks);
}

export async function POST(request){
    await connectDB();
    const { text } = await request.json();
    if(!text){ return Response.json({error: "Text is required"}, {status: 400}); }
    
    const newtask = await task.create({ text: text });
    return Response.json(newtask);
}

export async function DELETE(request){
    await connectDB();
    const { id } = await request.json();
    if(!id){ return Response.json({error: "ID is required"}, {status: 400}); }
    await task.findByIdAndDelete(id);
    return Response.json({message: "Task deleted"});
}

export async function PATCH(request){
    await connectDB();
    const { id, text } = await request.json();
    if(!id || !text){ return Response.json({error: "ID and Text are required"}, {status: 400}); }
    const updatedTask = await task.findByIdAndUpdate(id, { text }, { new: true });
    return Response.json(updatedTask);
}