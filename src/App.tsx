import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AdminLayout } from './components/Layout/AdminLayout';
import { Dashboard } from './pages/Dashboard';
import { EmailPage } from './pages/EmailPage';
import { ChatPage } from './pages/ChatPage';
import { CalendarPage } from './pages/CalendarPage';
import { UserDetailPage, UsersListPage } from './pages/UsersPages';
import {
  ForgotPasswordPage,
  LoginPage,
  MaintenancePage,
  NotFoundPage,
  SignupPage,
} from './pages/AuthPages';
import { AdvanceCardsPage, BasicCardsPage, GalleryGridPage } from './pages/CardsAndGalleryPages';
import { AdvanceTablePage, BasicTablePage } from './pages/TablesPages';
import {
  AreaChartPage,
  ColumnChartPage,
  FunnelChartPage,
  LineChartPage,
  PieChartPage,
} from './pages/ChartsPages';
import {
  AboutUsPage,
  BlankPage,
  ContactUsPage,
  FaqPage,
  PricingPage,
} from './pages/StaticPages';
import { EditorPage, IconsPage, LeafletPage, UIComponentsPage } from './pages/UtilityPages';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Standalone Auth & Error routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/not-found" element={<NotFoundPage />} />

          {/* Main Admin Shell routes */}
          <Route element={<AdminLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/email" element={<EmailPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/user" element={<UsersListPage />} />
            <Route path="/user/detail" element={<UserDetailPage />} />

            <Route path="/cards/basic" element={<BasicCardsPage />} />
            <Route path="/cards/advance" element={<AdvanceCardsPage />} />

            <Route path="/table/basic" element={<BasicTablePage />} />
            <Route path="/table/advance" element={<AdvanceTablePage />} />

            <Route path="/icons/bootstrap" element={<IconsPage mode="bootstrap" />} />
            <Route path="/icons/font-awesome" element={<IconsPage mode="fa" />} />

            <Route path="/gallery/grid" element={<GalleryGridPage />} />

            <Route path="/components/:component" element={<UIComponentsPage />} />

            <Route path="/pages/about-us" element={<AboutUsPage />} />
            <Route path="/pages/pricing" element={<PricingPage />} />
            <Route path="/pages/faq" element={<FaqPage />} />
            <Route path="/pages/contact-us" element={<ContactUsPage />} />
            <Route path="/pages/blank" element={<BlankPage />} />

            <Route path="/chart/line" element={<LineChartPage />} />
            <Route path="/chart/area" element={<AreaChartPage />} />
            <Route path="/chart/column" element={<ColumnChartPage />} />
            <Route path="/chart/funnel" element={<FunnelChartPage />} />
            <Route path="/chart/pie" element={<PieChartPage />} />

            <Route path="/leaflet" element={<LeafletPage />} />
            <Route path="/editor" element={<EditorPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
