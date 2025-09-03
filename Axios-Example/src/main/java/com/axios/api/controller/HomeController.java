package com.axios.api.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class HomeController {
    
    @GetMapping("/")
    @ResponseBody
    public String home() {
        return "<div style='font-family: Arial; text-align: center; margin-top: 100px;'>" +
               "<h1 style='color: #28a745;'>🚀 Axios Example API Server</h1>" +
               "<p style='font-size: 18px; color: #666;'>Your Spring Boot backend is running successfully!</p>" +
               "<div style='margin: 30px; padding: 20px; background: #f8f9fa; border-radius: 10px;'>" +
               "<h3>Available API Endpoints:</h3>" +
               "<p><strong>GET</strong> /api/v1/getProducts - Get all products</p>" +
               "<p><strong>POST</strong> /api/v1/saveProduct - Save a new product</p>" +
               "<p><strong>DELETE</strong> /api/v1/delete/{id} - Delete a product</p>" +
               "</div>" +
               "<p style='color: #888; font-size: 14px;'>Server running on port 8081</p>" +
               "</div>";
    }
}
