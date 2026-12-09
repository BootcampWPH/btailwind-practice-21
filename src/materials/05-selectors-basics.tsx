import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import { useRenderCount } from "@/components/useRenderCount"
import { create } from "zustand"

interface PostState {
  likes:number
  bookmarks:number
}

interface PostActions {
  addLike: () => void
  addBookmark: () => void
}

type PostStore = PostState & PostActions


const usePostStore = create<PostStore>()((set) => ({
  likes:0,
  bookmarks:0,
  addLike: () => set((state) => ({likes:state.likes + 1})),
  addBookmark: () => set((state) => ({bookmarks:state.bookmarks + 1}))
}))

function LikesWithoutSelector(){
 const {likes} = usePostStore()
 const renderRef = useRenderCount()

 return(
   <Card className="border-red-500">
      <CardTitle>Tanpa Selector</CardTitle>
      <p className="text-2xl font-bol">likes: {likes}</p>
      <Badge ref={renderRef} className="mt-2"/>
    </Card>
 )
}

function LikesWithSelector() {
  const likes = usePostStore((state) => state.likes)
  const renderRef = useRenderCount()

  return(
     <Card className="border-green-500">
      <CardTitle>Dengan Selector</CardTitle>
      <p className="text-2xl font-bol">likes: {likes}</p>
      <Badge ref={renderRef} className="mt-2"/>
    </Card>
  )
}

function BookmarkCounter() {
  const { bookmarks } = usePostStore();
  const renderRef = useRenderCount();

  return (
    <Card>
      <CardTitle>Latihan: BookmarksCounter</CardTitle>
      <p className="text-2xl font-bol">Bookmarks: {bookmarks}</p>
      <Badge ref={renderRef} className="mt-2" />
    </Card>
  );
}




function PostControls(){
  const addLike = usePostStore((state) => state.addLike)
  const addBookmark = usePostStore((state) => state.addBookmark)

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={addLike}>Tambah like</Button>
      <Button variant="secondary" onClick={addBookmark}>Tambah Bookmark</Button>
    </div>
  )
}



export default function SelectorsBasics() {
  return (
    <div className="space-y-4">
      <PostControls/>
      <div className="grid gap-4 sm:grid-cols-2">
        <LikesWithoutSelector/>
        <LikesWithSelector/>
        <BookmarkCounter/>
      </div>
    </div>
  )
}
