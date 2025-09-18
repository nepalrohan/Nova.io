import { cn } from "@/lib/utils";
import { CloudUploadIcon, ImageIcon } from "lucide-react";
import { Button } from "../ui/button";

export function RenderEmptyState({ isDragActive }: { isDragActive: boolean }) {
  return (
    <div className="text-center">
      <div className="flex items-center mx-auto justify-center rounded-full bg-muted mb-4 size-12">
        <CloudUploadIcon
          className={cn(
            "size-6 text-muted-foreground",
            isDragActive && "text-primary"
          )}
        />
      </div>

      <p className="text-base font-semibold text-foreground ">Drop your files here or <span className="font-bold text-primary cursor-pointer">Click to upload</span></p>

      <Button className="mt-4" type="button">Select File</Button>
    </div>
  );
}




export function RenderErrorState(){
    return(
        <div className=" text-center">
<div className="flex items-center mx-auto justify-center rounded-full bg-destructive/30 mb-4 size-12">
        <ImageIcon
          className={cn(
            "size-6 text-destructive",
            
          )}
        />
      </div>
      <p className="text-base font-semibold">Upload Failed</p>
       <p className="text-xs mt-1 text-muted-foreground">Something went wrong</p>
<Button className="mt-4" type="button">Retry File Upload</Button>
        </div>
    )
}



