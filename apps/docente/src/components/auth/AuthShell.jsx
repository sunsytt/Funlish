import logo from "../../assets/images/logoo.png";

export default function AuthShell({ children, maxWidth = "max-w-5xl" }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="p-4 sm:p-6">
        <img src={logo} alt="Logo Funlish" className="h-9 sm:h-10 w-auto" />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pb-10">
        <div className={`w-full ${maxWidth} bg-brand-glacier/40 rounded-[2rem] p-6 sm:p-10`}>
          {children}
        </div>
      </main>
    </div>
  );
}