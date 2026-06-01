import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storage } from '../utils/storage'
import { mockApi } from '../utils/fakeDelay'
import { categories as defaultCategories, dishes as defaultDishes } from '../mock/menuData'
import type { Dish, Category } from '../mock/menuData'

export const useMenuStore = defineStore('menu', () => {
  const categories = ref<Category[]>(defaultCategories)
  const dishes = ref<Dish[]>(defaultDishes)
  const currentCategory = ref<string>('all')
  const loading = ref(false)

  /** 根据当前分类过滤菜品 */
  const filteredDishes = computed(() => {
    const cat = currentCategory.value
    if (!cat || cat === 'all') return dishes.value
    // 检查是主分类还是子分类
    const isSubCategory = defaultCategories
      .flatMap(c => c.children || [])
      .some(c => c.id === cat)
    if (isSubCategory) {
      return dishes.value.filter(d => d.category === cat)
    }
    // 主分类：包含其所有子分类
    const parent = defaultCategories.find(c => c.id === cat)
    const subIds = parent?.children?.map(c => c.id) || []
    return dishes.value.filter(d => d.category === cat || subIds.includes(d.category))
  })

  /** 获取所有推荐菜品 */
  const recommendedDishes = computed(() =>
    dishes.value.filter(d => d.recommend)
  )

  /** 模拟加载菜品数据 */
  async function loadMenu() {
    loading.value = true
    const data = storage.get<{ categories: Category[]; dishes: Dish[] }>('menu')
    if (data) {
      const result = await mockApi(data)
      categories.value = result.categories
      dishes.value = result.dishes
    }
    loading.value = false
  }

  function setCategory(catId: string) {
    currentCategory.value = catId
  }

  /** 获取分类名称 */
  function getCategoryName(catId: string): string {
    const all = defaultCategories.flatMap(c => [c, ...(c.children || [])])
    return all.find(c => c.id === catId)?.name || catId
  }

  return {
    categories, dishes, currentCategory, loading,
    filteredDishes, recommendedDishes,
    loadMenu, setCategory, getCategoryName,
  }
})
