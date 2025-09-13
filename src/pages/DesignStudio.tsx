import Header from "@/components/Header";
import DesignInterface from "@/components/DesignInterface";

const DesignStudio = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <DesignInterface />
      </div>
    </main>
  );
};

export default DesignStudio;