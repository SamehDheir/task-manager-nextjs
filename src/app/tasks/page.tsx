import CardTask from "@/components/cardTask";
import Navbar from "@/components/navbar";

function Tasks() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 dark:bg-zinc-950 p-6 flex justify-center">
        <div className="w-full max-w-4xl space-y-8">
          <h1 className="text-4xl font-bold text-center text-zinc-800 dark:text-zinc-100">
            My Daily Tasks 📋
          </h1>

          <div className="grid grid-cols-1 gap-6">
            {/*  Card Task */}
            <CardTask />
            {/*  Card Task */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Tasks;
