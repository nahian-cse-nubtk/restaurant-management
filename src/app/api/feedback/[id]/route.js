import { ObjectId } from "mongodb"
import { feedback } from "../../route"
import { feedbackCollection } from "../../lib/dbconnect"
import { revalidatePath } from "next/cache"

export async function GET(request,{params}) {
  const {id} =await params
  const query ={_id: new ObjectId(id)}
  const reslut = await feedbackCollection.findOne(query)
  return Response.json(reslut)
}
export async function DELETE(request,{params}) {
  const {id} =await params
  const query ={_id: new ObjectId(id)}
  const reslut = await feedbackCollection.deleteOne(query)
  return Response.json(reslut)
}
export async function PATCH(request,{params}) {
    const {id} = await params
    const {message}= await request.json()
    const query = {_id: new ObjectId(id)}
    const updatedDoc={
        $set:{
            message
        }
    }
    const result = await feedbackCollection.updateOne(query,updatedDoc)
    revalidatePath('/feedback')
    return Response.json(result)

}