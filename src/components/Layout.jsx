import { Outlet, Link, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      <header className=" bg-green-600 text-white shadow-md">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h3 className="text-xl font-bold">Tourist App</h3>
            <nav className="flex space-x-6">
              <Link 
                to="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'bg-blue-700 !text-white' 
                    : '!text-white hover:bg-blue-500 hover:text-white'
                }`}
              >
                Dashboard
              </Link>
              <Link 
                to="/create" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/create') 
                    ? '!text-white bg-blue-700' 
                    : '!text-white hover:bg-blue-500 hover:text-white'
                }`}
              >
                Create Plan
              </Link>
              <Link 
                to="/plans" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/plans') 
                    ? 'bg-blue-700 !text-white' 
                    : '!text-white hover:bg-blue-500 hover:text-white'
                }`}
              >
                My Plans
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="flex-1 bg-gray-50">
        <div className="w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;