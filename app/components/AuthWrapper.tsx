import { FolderGit2 } from "lucide-react";

type AuthWrapperProps = {
  children: React.ReactNode;
};

export function AuthWrapper({ children }: AuthWrapperProps) {
  return (
    <div className="h-screen flex items-center justify-center flex-col">
        <div className="flex items-center mb-6">
           <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
              <FolderGit2 />
            </div>
            
        </div>
      {children}
    </div>
  );
}