
import { feedbackCollection } from "../lib/dbconnect";
import { feedback } from "../route";


export async function GET(request) {
    const result = await feedbackCollection.find().toArray()
    return Response.json(result)

}

export async function POST(request) {
    const {message} = await request.json()
    if(!message || typeof message != 'string'){
        return Response.json({
            status: 400,
            message: "Please Send a message"
        })
    }
const newFeedBack = {message, date: new Date()}

const result = await feedbackCollection.insertOne(newFeedBack)
return Response.json(result)


}