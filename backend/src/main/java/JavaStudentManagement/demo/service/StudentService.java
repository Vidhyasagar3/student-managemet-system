package JavaStudentManagement.demo.service;

import JavaStudentManagement.demo.entity.Student;
import JavaStudentManagement.demo.exception.DuplicateEmailException;
import JavaStudentManagement.demo.exception.ResourceNotFoundException;
import JavaStudentManagement.demo.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public Page<Student> search(String q, Pageable pageable) {
        return repo.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(q, q, pageable);
    }

    public Student getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    public Student create(Student s) {
        if (repo.existsByEmail(s.getEmail())) {
            throw new DuplicateEmailException("Email already exists");
        }
        s.setId(null);
        return repo.save(s);
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        if (repo.existsByEmailAndIdNot(updated.getEmail(), id)) {
            throw new DuplicateEmailException("Email already exists");
        }
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setCourse(updated.getCourse());
        existing.setDob(updated.getDob());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.delete(getById(id));
    }
}