package com.hospital.management.config;

import com.hospital.management.entity.Doctor;
import com.hospital.management.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private DoctorRepository doctorRepository;

    @Override
    public void run(String... args) throws Exception {
        if (doctorRepository.count() == 0) {
            // Add doctors by specialization
            System.out.println("Seeding initial doctors by specialization...");

            // Cardiologists
            doctorRepository.save(new Doctor("Dr. John Smith", "Cardiologist", "123-456-7890"));
            doctorRepository.save(new Doctor("Dr. Sarah Adams", "Cardiologist", "123-456-7891"));

            // Neurologists
            doctorRepository.save(new Doctor("Dr. Gregory House", "Neurologist", "234-567-8901"));
            doctorRepository.save(new Doctor("Dr. Stephen Strange", "Neurologist", "234-567-8902"));

            // Pediatricians
            doctorRepository.save(new Doctor("Dr. Emily Brown", "Pediatrician", "345-678-9012"));
            
            // Orthopedists
            doctorRepository.save(new Doctor("Dr. Alan Grant", "Orthopedist", "456-789-0123"));
            
            // General Surgeons
            doctorRepository.save(new Doctor("Dr. Meredith Grey", "General Surgeon", "567-890-1234"));

            System.out.println("Doctors have been successfully added to the database.");
        }
    }
}
