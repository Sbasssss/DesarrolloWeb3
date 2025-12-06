"use client"

import type React from "react"
import { useState } from "react"
import {
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Box,
  Typography,
  FormHelperText,
} from "@mui/material"

export function Formulario() {
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [imageUrl, setImageUrl] = useState("")

  const [touched, setTouched] = useState({
    title: false,
    price: false,
    description: false,
    category: false,
    imageUrl: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const validateField = (field: string, value: string) => {
    if (!value.trim()) return "This field is required"
    if (field === "price" && (isNaN(Number(value)) || Number(value) <= 0)) return "Price must be a positive number"
    return ""
  }

  const isFormValid =
    title.trim() !== "" &&
    price.trim() !== "" &&
    !isNaN(Number(price)) &&
    Number(price) > 0 &&
    description.trim() !== "" &&
    category !== "" &&
    imageUrl.trim() !== ""

  const handleBlur = (field: keyof typeof touched) => {
    setTouched({ ...touched, [field]: true })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setTouched({
      title: true,
      price: true,
      description: true,
      category: true,
      imageUrl: true,
    })

    if (isFormValid) {
      console.log("Product saved:", { title, price, description, category, imageUrl })
      setSubmitted(true)

      setTimeout(() => {
        setTitle("")
        setPrice("")
        setDescription("")
        setCategory("")
        setImageUrl("")
        setSubmitted(false)
        setTouched({
          title: false,
          price: false,
          description: false,
          category: false,
          imageUrl: false,
        })
      }, 3000)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <Box className="bg-white rounded-lg shadow-md p-8">
        <Typography variant="h4" component="h1" className="font-bold text-gray-900 mb-8">
          Register Product
        </Typography>

        <form onSubmit={handleSubmit}>
          <Box className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-6 mb-6">
            <TextField
              label="Title"
              name="title"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => handleBlur("title")}
              error={touched.title && !!validateField("title", title)}
              helperText={touched.title && validateField("title", title)}
              placeholder="Camisa manga larga"
              fullWidth
              required
            />

            <TextField
              label="Price"
              name="price"
              id="price"
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              onBlur={() => handleBlur("price")}
              error={touched.price && !!validateField("price", price)}
              helperText={touched.price && validateField("price", price)}
              placeholder="100"
              fullWidth
              required
            />
          </Box>

          <Box className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <TextField
              label="Description"
              name="description"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={() => handleBlur("description")}
              error={touched.description && !!validateField("description", description)}
              helperText={touched.description && validateField("description", description)}
              placeholder="lore ipsum"
              fullWidth
              required
            />

            <FormControl fullWidth required error={touched.category && category === ""}>
              <InputLabel id="category-label">Category</InputLabel>
              <Select
                labelId="category-label"
                name="category"
                id="category"
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
                onBlur={() => handleBlur("category")}
              >
                <MenuItem value="">
                  <em>Select category...</em>
                </MenuItem>
                <MenuItem value="Clothes">Clothes</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Furniture">Furniture</MenuItem>
                <MenuItem value="Toys">Toys</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </Select>
              {touched.category && category === "" && <FormHelperText>This field is required</FormHelperText>}
            </FormControl>
          </Box>

          <Box className="mb-6">
            <TextField
              label="Image URL"
              name="imageUrl"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              onBlur={() => handleBlur("imageUrl")}
              error={touched.imageUrl && !!validateField("imageUrl", imageUrl)}
              helperText={touched.imageUrl && validateField("imageUrl", imageUrl)}
              placeholder="https://www.dalesocar.com/cdn/shop/files/1_6.png?v=1724672938"
              fullWidth
              required
            />
          </Box>

          <Box className="flex justify-end pt-4 mb-4">
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={!isFormValid}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                px: 4,
                py: 1.5,
              }}
            >
              Save Product
            </Button>
          </Box>

          {submitted && (
            <Alert severity="success" className="mt-4">
              Product saved successfully! The form will reset in 3 seconds.
            </Alert>
          )}
        </form>
      </Box>
    </div>
  )
}
