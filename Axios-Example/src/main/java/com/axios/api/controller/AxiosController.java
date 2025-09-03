package com.axios.api.controller;

import com.axios.api.model.Product;
import com.axios.api.repository.AxiosRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://localhost:5174"})
@RequiredArgsConstructor
public class AxiosController {
    
    private final AxiosRepository axiosRepository;
    
    @PostMapping("/saveProduct")
    public ResponseEntity<Product> saveProduct(
        @RequestParam("name") String name,
        @RequestParam("quantity") Integer quantity,
        @RequestParam("price") Double price,
        @RequestParam("category") String category,
        @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        try {
            String imageName = null;
            if (image != null && !image.isEmpty()) {
                imageName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
                String uploadsDir = "uploads"; // <-- Use this!
                java.nio.file.Path uploadPath = java.nio.file.Paths.get(uploadsDir);
                if (!java.nio.file.Files.exists(uploadPath)) {
                    java.nio.file.Files.createDirectories(uploadPath);
                }
                java.nio.file.Path filePath = uploadPath.resolve(imageName);
                System.out.println("Saving image to: " + filePath.toAbsolutePath());
                try (java.io.InputStream is = image.getInputStream()) {
                    java.nio.file.Files.copy(is, filePath, java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                }
            }
            Product product = new Product();
            product.setName(name);
            product.setQuantity(quantity);
            product.setPrice(price);
            product.setCategory(category);
            product.setImage(imageName);
            Product savedProduct = axiosRepository.save(product);
            return ResponseEntity.ok(savedProduct);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/getProducts")
    public ResponseEntity<List<Product>> getProducts() {
        try {
            List<Product> products = axiosRepository.findAll();
            return ResponseEntity.ok(products);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        try {
            if (axiosRepository.existsById(id)) {
                axiosRepository.deleteById(id);
                return ResponseEntity.ok().build();
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/getProduct/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Optional<Product> product = axiosRepository.findById(id);
        return product.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }
}
