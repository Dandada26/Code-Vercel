import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function SearchResultSkeleton() {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-5 w-3/4 mt-2" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-6 w-20" />
      </CardFooter>
    </Card>
  )
}
