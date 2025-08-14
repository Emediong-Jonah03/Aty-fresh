"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ProductFiltersProps {
  selectedCategory: string
  sortBy: string
  onFilterChange: (category: string, sort: string) => void
}

export function ProductFilters({ selectedCategory, sortBy, onFilterChange }: ProductFiltersProps) {
  const categories = [
    { value: "all", label: "All Products" },
    { value: "crayfish", label: "Crayfish" },
    { value: "smoked-fish", label: "Smoked Fish" },
    { value: "dried-fish", label: "Dried Fish" },
    { value: "seafood-mix", label: "Seafood Mix" },
  ]

  const handleCategoryChange = (category: string) => {
    onFilterChange(category, sortBy)
  }

  const handleSortChange = (sort: string) => {
    onFilterChange(selectedCategory, sort)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedCategory} onValueChange={handleCategoryChange}>
            {categories.map((category) => (
              <div key={category.value} className="flex items-center space-x-2">
                <RadioGroupItem value={category.value} id={category.value} />
                <Label htmlFor={category.value} className="cursor-pointer">
                  {category.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Sort By</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="price-low">Price (Low to High)</SelectItem>
              <SelectItem value="price-high">Price (High to Low)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Availability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="in-stock" className="rounded" defaultChecked />
              <Label htmlFor="in-stock" className="cursor-pointer">
                In Stock
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="out-of-stock" className="rounded" />
              <Label htmlFor="out-of-stock" className="cursor-pointer">
                Out of Stock
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
