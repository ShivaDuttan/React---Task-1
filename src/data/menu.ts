export interface MenuItemChild {
  label: string;
  route: string;
}

export interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  children?: MenuItemChild[];
}

export const silkMenu: MenuItem[] = [
  { label: 'Dashboard', icon: 'bi bi-speedometer2', route: '/' },
  { label: 'Email', icon: 'bi bi-envelope-open', route: '/email' },
  { label: 'Chat', icon: 'bi bi-chat-dots', route: '/chat' },
  { label: 'Calendar', icon: 'bi bi-calendar-week', route: '/calendar' },
  {
    label: 'Users',
    icon: 'bi bi-people',
    children: [
      { label: 'User List', route: '/user' },
      { label: 'User Detail', route: '/user/detail' },
    ],
  },
  {
    label: 'Authentication',
    icon: 'bi bi-person',
    children: [
      { label: 'Login', route: '/login' },
      { label: 'Signup', route: '/signup' },
      { label: 'Forgot Password', route: '/forgot-password' },
    ],
  },
  {
    label: 'Error Pages',
    icon: 'bi bi-exclamation-circle',
    children: [
      { label: '404', route: '/not-found' },
      { label: 'Maintenance', route: '/maintenance' },
    ],
  },
  {
    label: 'Card',
    icon: 'bi bi-card-heading',
    children: [
      { label: 'Basic', route: '/cards/basic' },
      { label: 'Advance', route: '/cards/advance' },
    ],
  },
  {
    label: 'Table',
    icon: 'bi bi-table',
    children: [
      { label: 'Basic', route: '/table/basic' },
      { label: 'Advance', route: '/table/advance' },
    ],
  },
  {
    label: 'Icons',
    icon: 'bi bi-bootstrap',
    children: [
      { label: 'Bootstrap icons', route: '/icons/bootstrap' },
      { label: 'Font awesome', route: '/icons/font-awesome' },
    ],
  },
  {
    label: 'Media',
    icon: 'bi bi-card-image',
    children: [{ label: 'Gallery Grid', route: '/gallery/grid' }],
  },
  {
    label: 'UI Components',
    icon: 'bi bi-columns',
    children: [
      { label: 'Accordion', route: '/components/accordion' },
      { label: 'Alerts', route: '/components/alerts' },
      { label: 'Badge', route: '/components/badge' },
      { label: 'Breadcrumb', route: '/components/breadcrumb' },
      { label: 'Buttons', route: '/components/buttons' },
      { label: 'Collapse', route: '/components/collapse' },
      { label: 'Dropdowns', route: '/components/dropdowns' },
      { label: 'List Group', route: '/components/list-group' },
      { label: 'Modal', route: '/components/modal' },
      { label: 'Navbar', route: '/components/navbar' },
      { label: 'Pagination', route: '/components/pagination' },
      { label: 'Progress', route: '/components/progress' },
      { label: 'Spinners', route: '/components/spinners' },
    ],
  },
  {
    label: 'Pages',
    icon: 'bi bi-file-earmark',
    children: [
      { label: 'About us', route: '/pages/about-us' },
      { label: 'Pricing', route: '/pages/pricing' },
      { label: 'Faq', route: '/pages/faq' },
      { label: 'Contact', route: '/pages/contact-us' },
      { label: 'Blank', route: '/pages/blank' },
    ],
  },
  {
    label: 'Chart',
    icon: 'bi bi-bar-chart',
    children: [
      { label: 'Line', route: '/chart/line' },
      { label: 'Area', route: '/chart/area' },
      { label: 'Column', route: '/chart/column' },
      { label: 'Funnel', route: '/chart/funnel' },
      { label: 'Pie', route: '/chart/pie' },
    ],
  },
  { label: 'Leaflet', icon: 'bi bi-map', route: '/leaflet' },
  { label: 'Editor', icon: 'bi bi-body-text', route: '/editor' },
];
