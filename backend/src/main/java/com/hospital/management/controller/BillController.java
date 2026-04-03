package com.hospital.management.controller;

import com.hospital.management.entity.Bill;
import com.hospital.management.repository.BillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillController {

    @Autowired
    private BillRepository billRepository;

    @GetMapping
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    @PostMapping
    public Bill createBill(@RequestBody Bill bill) {
        return billRepository.save(bill);
    }

    @GetMapping("/{id}")
    public Bill getBillById(@PathVariable Long id) {
        return billRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Bill updateBill(@PathVariable Long id, @RequestBody Bill billDetails) {
        Bill bill = billRepository.findById(id).orElse(null);
        if (bill != null) {
            bill.setPatient(billDetails.getPatient());
            bill.setAmount(billDetails.getAmount());
            bill.setStatus(billDetails.getStatus());
            return billRepository.save(bill);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteBill(@PathVariable Long id) {
        billRepository.deleteById(id);
    }
}
