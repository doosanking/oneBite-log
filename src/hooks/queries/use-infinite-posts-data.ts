import { fetchPosts } from "@/api/post";
import { QUERY_KEY } from "@/lib/constans";
import { useSession } from "@/store/session";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";


const PAGE_SIZE = 5;


export function useInfinitePostsData(authorId?:string){

    const session = useSession();
    const queryClient = useQueryClient();
    return useInfiniteQuery({
        queryKey: !authorId ? QUERY_KEY.post.list : QUERY_KEY.post.userList(authorId), 
        queryFn: async ({pageParam})=>{
            const from = pageParam * PAGE_SIZE;
            const to = from + PAGE_SIZE -1;
            const posts = await fetchPosts({from, to, userId:session!.user.id,authorId})
            posts.forEach((post)=>{
                queryClient.setQueryData(QUERY_KEY.post.byId(post.id), post);
            })

            return posts.map((post)=>post.id);
        },
        initialPageParam:0,
        getNextPageParam:(lastPage, allPages)=>{
            if(lastPage.length < PAGE_SIZE) return undefined;
            return allPages.length;
        },

        staleTime:Infinity,
    });
}