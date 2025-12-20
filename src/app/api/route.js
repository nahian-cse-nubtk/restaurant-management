export const feedback =[
    {
    id: 1,
    message: 'Khaber khub moja cilo'
},
    {
    id: 2,
    message: 'Khaber khub moja cilo'
},
    {
    id: 3,
    message: 'Khaber khub moja cilo'
},
]
export async function GET(request){
    return Response.json({
        status: 200,
        message: "Allhamdulilla Api is created"
    })
}