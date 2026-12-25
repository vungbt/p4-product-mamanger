import { lazy } from 'react';
import { ROUTES } from '@/constants/constants';
import type { IRoute } from '@/routing/route.types';

const AdminLoginScreen = lazy(() => import('@/modules/admin/login/page'));
const AdminDashboardScreen = lazy(() => import('@/modules/admin/dashboard/page'));
const AdminProductsScreen = lazy(() => import('@/modules/admin/products/page'));
const AdminProductDetailScreen = lazy(() => import('@/modules/admin/products/detail-page'));
const AdminProductFormScreen = lazy(() => import('@/modules/admin/products/form-page'));
const AdminCategoriesScreen = lazy(() => import('@/modules/admin/categories/page'));
const AdminOrdersScreen = lazy(() => import('@/modules/admin/orders/page'));
const AdminProductVariantsScreen = lazy(() => import('@/modules/admin/products/variants/page'));
const AdminProcessesScreen = lazy(() => import('@/modules/admin/processes/page'));
const AdminProcessDetailScreen = lazy(() => import('@/modules/admin/processes/detail-page'));
const AdminLayout = lazy(() => import('@/modules/admin/layout/layout'));
const AdminPromotionsScreen = lazy(() => import('@/modules/admin/promotions/page'));
const AdminCouponsScreen = lazy(() => import('@/modules/admin/coupons/page'));
const AdminCouponDetailScreen = lazy(() => import('@/modules/admin/coupons/detail-page'));
const AccountProfileScreen = lazy(() => import('@/modules/account/profile/page'));
const AccountEmailChangeScreen = lazy(() => import('@/modules/account/email-change/page'));
const AdminSettingsScreen = lazy(() => import('@/modules/admin/settings/page'));
const AdminOrderDetailScreen = lazy(() => import('@/modules/admin/orders/components/detail-page'));

export const adminLoginRoute: IRoute = {
  path: ROUTES.admin.login,
  name: 'admin-login',
  component: AdminLoginScreen,
  guestOnly: true,
  guestAuthority: ['admin'],
  guestRedirect: ROUTES.admin.dashboard,
  hideInMenu: true,
};

export const adminPortalRoutes: IRoute[] = [
  {
    path: '/admin',
    name: 'admin-portal',
    component: AdminLayout,
    authority: ['admin'],
    loginPath: ROUTES.admin.login,
    hideInMenu: true,
    routes: [
      {
        path: ROUTES.admin.dashboard,
        name: 'admin-dashboard',
        ability: { action: 'read', subject: 'Report' },
        label: 'Dashboard',
        iconName: 'chart',
        component: AdminDashboardScreen,
        exact: true,
      },
      {
        path: ROUTES.admin.products,
        name: 'admin-products',
        label: 'Products',
        iconName: 'grid',
        component: AdminProductsScreen,
        existSubMenu: true,
        routes: [
          {
            path: ROUTES.admin.products,
            name: 'product-list',
            ability: { action: 'read', subject: 'Catalog' },
            label: 'Product list',
            component: AdminProductsScreen,
            exact: true,
          },
          {
            path: ROUTES.admin['product-categories'],
            name: 'product-categories',
            ability: { action: 'read', subject: 'Catalog' },
            label: 'Categories',
            component: AdminCategoriesScreen,
            exact: true,
          },
          {
            path: ROUTES.admin['product-variants'],
            name: 'product-variants',
            ability: { action: 'read', subject: 'Catalog' },
            label: 'SKU and Variants',
            component: AdminProductVariantsScreen,
            exact: true,
          },
          {
            path: ROUTES.admin['product-new'],
            name: 'product-new',
            ability: { action: 'write', subject: 'Catalog' },
            label: 'Create product',
            component: AdminProductFormScreen,
            exact: true,
          },
          {
            path: '/admin/products/:id/edit',
            name: 'product-edit',
            ability: { action: 'write', subject: 'Catalog' },
            label: 'Edit product',
            component: AdminProductFormScreen,
            hideInMenu: true,
          },
          {
            path: '/admin/products/:id',
            name: 'product-detail',
            ability: { action: 'read', subject: 'Catalog' },
            label: 'Product details',
            component: AdminProductDetailScreen,
            hideInMenu: true,
          },
        ],
      },
      {
        path: ROUTES.admin.orders,
        name: 'admin-orders',
        ability: { action: 'read', subject: 'Order' },
        label: 'Orders',
        iconName: 'receiptSearch',
        component: AdminOrdersScreen,
        exact: true,
      },
      {
        path: '/admin/orders/:id',
        name: 'order-detail',
        ability: { action: 'read', subject: 'Order' },
        label: 'Order details',
        component: AdminOrderDetailScreen,
        hideInMenu: true,
      },
      {
        path: ROUTES.admin.profile,
        name: 'account-profile',
        label: 'Profile',
        iconName: 'user',
        component: AccountProfileScreen,
        exact: true,
        hideInMenu: true,
      },
      {
        path: ROUTES.admin['email-change'],
        name: 'account-email-change',
        label: 'Change Email',
        iconName: 'user',
        component: AccountEmailChangeScreen,
        exact: true,
        hideInMenu: true,
      },
      {
        path: ROUTES.admin.settings,
        name: 'admin-settings',
        ability: { action: 'manage', subject: 'Settings' },
        label: 'Settings',
        iconName: 'settings',
        component: AdminSettingsScreen,
        exact: true,
      },
      {
        path: ROUTES.admin.processes,
        name: 'admin-processes',
        label: 'Processes',
        iconName: 'refresh',
        component: AdminProcessesScreen,
        exact: true,
      },
      {
        path: '/admin/processes/:id',
        name: 'process-detail',
        label: 'Process details',
        component: AdminProcessDetailScreen,
        hideInMenu: true,
      },
      {
        path: ROUTES.admin.promotions,
        name: 'admin-promotions',
        ability: { action: 'read', subject: 'Promotion' },
        label: 'Promotions',
        iconName: 'tag',
        component: AdminPromotionsScreen,
        exact: true,
      },
      {
        path: ROUTES.admin.coupons,
        name: 'admin-coupons',
        ability: { action: 'read', subject: 'Promotion' },
        label: 'Coupons',
        iconName: 'ticket',
        component: AdminCouponsScreen,
        exact: true,
      },
      {
        path: '/admin/coupons/:id',
        name: 'coupon-detail',
        ability: { action: 'read', subject: 'Promotion' },
        label: 'Coupon details',
        component: AdminCouponDetailScreen,
        hideInMenu: true,
      },
    ],
  },
];
