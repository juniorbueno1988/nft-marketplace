
import type { NFT } from '../types/nft'

const CART_STORAGE_KEY = 'nft-marketplace-cart'

export function getCart(): NFT[] {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY)

    if (!storedCart) {
      return []
    }

    return JSON.parse(storedCart) as NFT[]
  } catch {
    return []
  }
}

export function saveCart(cart: NFT[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
}

export function addToCart(nft: NFT): boolean {
  const cart = getCart()

  const alreadyExists = cart.some((item) => item.id === nft.id)

  if (alreadyExists) {
    return false
  }

  saveCart([...cart, nft])

  return true
}

export function removeFromCart(nftId: string): void {
  const cart = getCart()

  const updatedCart = cart.filter((item) => item.id !== nftId)

  saveCart(updatedCart)
}

export function clearCart(): void {
  localStorage.removeItem(CART_STORAGE_KEY)
}
