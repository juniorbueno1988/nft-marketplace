
import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from '@tanstack/react-router'

import App from '../App'
import NftsPage from '../pages/NftsPage'
import NftDetailPage from '../pages/NftDetailPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'
import LoginPage from '../pages/LoginPage'
import SignupPage from '../pages/SignupPage'
import OrderConfirmationPage from '../pages/OrderConfirmationPage'
import ProfilePage from '../pages/ProfilePage'
import WalletsPage from '../pages/WalletsPage'
import MainLayout from '../layouts/MainLayout'
import { getCurrentUser } from '../services/user'

function requireAuth() {
  if (!getCurrentUser()) {
    throw redirect({
      to: '/login',
    })
  }
}

const rootRoute = createRootRoute({
  component: MainLayout,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App,
})

const nftsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/nfts',
  component: NftsPage,
})

const nftDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/nfts/$id',
  component: NftDetailPage,
})

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
})

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: CheckoutPage,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: SignupPage,
})

const orderConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/order-confirmation',
  component: OrderConfirmationPage,
})

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: ProfilePage,
  beforeLoad: requireAuth,
})

const walletsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/wallets',
  component: WalletsPage,
  beforeLoad: requireAuth,
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  nftsRoute,
  nftDetailRoute,
  cartRoute,
  checkoutRoute,
  loginRoute,
  signupRoute,
  orderConfirmationRoute,
  profileRoute,
  walletsRoute,
])

export const router = createRouter({
  routeTree,
})
