import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";


// берем глобальные стили
import GlobalStyles from "./styles/GlobalStyles"
import Dashboard from "./pages/Dashboard";
import Cabins from "./pages/Cabins";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Account from "./pages/Account";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";
import Bookings from "./pages/Bookings";

// Tanstack query где хранится все запросы и кеши
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Устаревшее время 
      staleTime: 60 * 1000,
    }
  }
})

function App() {
  return (
// Обворачиваем все в Provider и теперь к этому провайдеру будут иметь доступ все наши хуки
    <QueryClientProvider client={queryClient}>
    <ReactQueryDevtools initialIsOpen={false}/>

    <GlobalStyles />
    <BrowserRouter>
    <Routes>
      <Route element={<AppLayout />}>
        {/* берем элемент из router dom и что бы url адрес совпадал в стеке историй */}
        <Route index element={<Navigate replace to="dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="bookings" element={<Bookings />} /> 
        <Route path="cabins" element={<Cabins />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
        <Route path="account" element={<Account />} />
      </Route>
      
        <Route path="login" element={<Login />} />
        <Route path="*" element={<PageNotFound />} />
    </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  
  )
}
export default App; 