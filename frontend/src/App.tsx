
import {TodoPage} from "./todo/TodoPage.tsx";
import {useState} from "react";
import {ArchivePage} from "./todo/ArchivePage.tsx";

function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <TodoPage />;
            case 'archive':
                return <ArchivePage />;
            default:
                return <TodoPage />;

        }
    }

  return (
          <div>
              <nav>
                  <button className={"border-black bg-gray-600 px-2 text-white h-[40px] mr-2 ml-2"} onClick={() => setCurrentPage('home')}>Home</button>
                  <button className={"border-black bg-gray-600 px-2 text-white h-[40px] mr-2 ml-2"} onClick={() => setCurrentPage('archive')}>Archives</button>
              </nav>
              {renderPage()}
          </div>
  )
}

export default App;
