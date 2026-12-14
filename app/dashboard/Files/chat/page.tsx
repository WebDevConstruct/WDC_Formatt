import ChatShell from "@/app/components/ChatShell";
const course = process.env.RAG_COURSES!?.split(",")?.map((v)=> v?.trim())?.filter(Boolean)
export default function Chat(){
    return(
        <div>
            <ChatShell courses={course}/>
        </div>
    )
}