// ==========================================
// Student Management Portal - Frontend Application Controller
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // API Base Endpoints
    const API_BASE = '/api';
    const AUTH_URL = `${API_BASE}/auth/login`;
    const STUDENTS_URL = `${API_BASE}/students`;

    // State Variables
    let studentsCache = [];
    let activeDeleteId = null;

    // --- DOM Elements ---
    
    // Views
    const loginView = document.getElementById('loginView');
    const portalView = document.getElementById('portalView');
    
    // Auth elements
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const loginErrorText = document.getElementById('loginErrorText');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminUserDisplay = document.getElementById('adminUserDisplay');
    const avatarName = document.getElementById('avatarName');
    
    // Theme and Layout
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    // Stats Counter
    const statTotalStudents = document.getElementById('statTotalStudents');
    const statDepartments = document.getElementById('statDepartments');
    const statCourses = document.getElementById('statCourses');

    // Table elements
    const searchBar = document.getElementById('searchBar');
    const studentTable = document.getElementById('studentTable');
    const studentTableBody = document.getElementById('studentTableBody');
    const tableEmptyState = document.getElementById('tableEmptyState');
    const openAddStudentModal = document.getElementById('openAddStudentModal');

    // Forms & Modals
    const studentModal = document.getElementById('studentModal');
    const closeStudentModal = document.getElementById('closeStudentModal');
    const cancelStudentModal = document.getElementById('cancelStudentModal');
    const studentForm = document.getElementById('studentForm');
    const saveStudentBtn = document.getElementById('saveStudentBtn');
    const modalTitle = document.getElementById('modalTitle');
    
    // Modal input fields
    const studentDbId = document.getElementById('studentDbId');
    const formStudentId = document.getElementById('formStudentId');
    const formFullName = document.getElementById('formFullName');
    const formEmailId = document.getElementById('formEmailId');
    const formPhoneNumber = document.getElementById('formPhoneNumber');
    const formDepartment = document.getElementById('formDepartment');
    const formCourseName = document.getElementById('formCourseName');
    const formAddress = document.getElementById('formAddress');

    // Details Modal
    const detailsModal = document.getElementById('detailsModal');
    const closeDetailsModal = document.getElementById('closeDetailsModal');
    const closeDetailsModalBtn = document.getElementById('closeDetailsModalBtn');
    const detStudentId = document.getElementById('detStudentId');
    const detFullName = document.getElementById('detFullName');
    const detEmailId = document.getElementById('detEmailId');
    const detPhoneNumber = document.getElementById('detPhoneNumber');
    const detDepartment = document.getElementById('detDepartment');
    const detCourseName = document.getElementById('detCourseName');
    const detAddress = document.getElementById('detAddress');
    const detCreatedAt = document.getElementById('detCreatedAt');

    // Delete Modal
    const deleteConfirmModal = document.getElementById('deleteConfirmModal');
    const closeDeleteConfirmModal = document.getElementById('closeDeleteConfirmModal');
    const cancelDeleteConfirmModal = document.getElementById('cancelDeleteConfirmModal');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    const deleteStudentNameText = document.getElementById('deleteStudentNameText');
    const deleteStudentIdText = document.getElementById('deleteStudentIdText');

    const toastContainer = document.getElementById('toastContainer');

    // ==========================================
    // INITIALIZATION & SESSION CHECKS
    // ==========================================

    function checkAuthSession() {
        const token = localStorage.getItem('adminToken');
        const username = localStorage.getItem('adminUsername');

        if (token && username) {
            // User is authenticated
            loginView.classList.remove('active');
            portalView.classList.add('active');
            adminUserDisplay.textContent = username;
            avatarName.textContent = username.charAt(0).toUpperCase();
            loadStudents();
        } else {
            // User needs to authenticate
            portalView.classList.remove('active');
            loginView.classList.add('active');
        }
    }

    // Initialize Theme from localStorage
    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'bx bx-moon';
        } else {
            themeIcon.className = 'bx bx-sun';
        }
    }

    // ==========================================
    // TOAST SYSTEM
    // ==========================================
    
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = 'bx-check-circle';
        if (type === 'danger') icon = 'bx-error-circle';
        if (type === 'warning') icon = 'bx-error';
        
        toast.innerHTML = `
            <i class='bx ${icon} toast-icon'></i>
            <span class="toast-message">${message}</span>
        `;
        
        toastContainer.appendChild(toast);

        // Slide out & remove after 4 seconds
        setTimeout(() => {
            toast.style.animation = 'fadeIn 0.3s reverse forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3700);
    }

    // ==========================================
    // API CALLS: AUTHENTICATION
    // ==========================================

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginError.style.display = 'none';

        const usernameVal = document.getElementById('username').value.trim();
        const passwordVal = document.getElementById('password').value;

        if (!usernameVal || !passwordVal) {
            showLoginError('Username and password fields are required.');
            return;
        }

        try {
            const response = await fetch(AUTH_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: usernameVal,
                    password: passwordVal
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                localStorage.setItem('adminToken', data.token);
                localStorage.setItem('adminUsername', data.username);
                showToast('Authentication Successful! Welcome to EduPortal.', 'success');
                checkAuthSession();
                // Reset form
                loginForm.reset();
            } else {
                showLoginError(data.message || 'Invalid username or password!');
            }
        } catch (error) {
            console.error('Login error:', error);
            showLoginError('Server connection lost. Please try again later.');
        }
    });

    function showLoginError(msg) {
        loginErrorText.textContent = msg;
        loginError.style.display = 'flex';
    }

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUsername');
        showToast('Logged out successfully.', 'info');
        checkAuthSession();
    });

    // ==========================================
    // API CALLS: STUDENT CRUD ACTIONS
    // ==========================================

    async function loadStudents(searchQuery = '') {
        let url = STUDENTS_URL;
        if (searchQuery) {
            url += `?search=${encodeURIComponent(searchQuery)}`;
        }

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Could not fetch records');
            
            const students = await response.json();
            studentsCache = students;
            renderStudentsTable(students);
            calculateDashboardStats(students);
        } catch (error) {
            console.error('Fetch error:', error);
            showToast('Unable to load student database records.', 'danger');
        }
    }

    function renderStudentsTable(students) {
        studentTableBody.innerHTML = '';

        if (students.length === 0) {
            studentTable.style.display = 'none';
            tableEmptyState.classList.add('active');
            return;
        }

        studentTable.style.display = 'table';
        tableEmptyState.classList.remove('active');

        students.forEach(student => {
            const tr = document.createElement('tr');
            
            // Set department badge class
            let deptClass = 'dept-generic';
            const dept = student.department ? student.department.toUpperCase() : '';
            if (dept === 'CSE') deptClass = 'dept-cse';
            else if (dept === 'ECE') deptClass = 'dept-ece';
            else if (dept === 'ME') deptClass = 'dept-me';
            else if (dept === 'CIVIL') deptClass = 'dept-civil';

            tr.innerHTML = `
                <td style="font-weight: 600; color: var(--primary);">${escapeHTML(student.studentId)}</td>
                <td style="font-weight: 500;">${escapeHTML(student.fullName)}</td>
                <td>${escapeHTML(student.emailId)}</td>
                <td>${escapeHTML(student.phoneNumber)}</td>
                <td><span class="student-badge ${deptClass}">${escapeHTML(student.department)}</span></td>
                <td>${escapeHTML(student.courseName)}</td>
                <td class="action-btns-cell">
                    <button class="btn-icon view-btn" data-id="${student.id}" title="View Details">
                        <i class='bx bx-show-alt'></i>
                    </button>
                    <button class="btn-icon edit-btn" data-id="${student.id}" title="Edit Record">
                        <i class='bx bx-edit-alt'></i>
                    </button>
                    <button class="btn-icon delete-btn" data-id="${student.id}" title="Delete Record">
                        <i class='bx bx-trash'></i>
                    </button>
                </td>
            `;
            studentTableBody.appendChild(tr);
        });

        // Add Event Listeners for actions
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => openDetails(btn.dataset.id));
        });
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => openEditForm(btn.dataset.id));
        });
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => openDeleteConfirm(btn.dataset.id));
        });
    }

    function calculateDashboardStats(students) {
        // Since we load the full cached list or searched list,
        // let's compute stats using cache to keep them realistic, or use total from backend.
        // For a full robust app, we'll calculate it on total records loaded.
        statTotalStudents.textContent = studentsCache.length;

        const depts = new Set();
        const courses = new Set();
        studentsCache.forEach(s => {
            if (s.department) depts.add(s.department.trim().toUpperCase());
            if (s.courseName) courses.add(s.courseName.trim().toUpperCase());
        });

        statDepartments.textContent = depts.size;
        statCourses.textContent = courses.size;
    }

    // Live search debounced
    let searchTimeout = null;
    searchBar.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            loadStudents(e.target.value.trim());
        }, 300);
    });

    // ==========================================
    // CLIENT SIDE VALIDATIONS & SUBMISSIONS
    // ==========================================

    function clearValidationErrors() {
        const fields = [formStudentId, formFullName, formEmailId, formPhoneNumber, formDepartment, formCourseName, formAddress];
        fields.forEach(field => {
            field.classList.remove('is-invalid');
        });
        document.querySelectorAll('.invalid-feedback').forEach(div => {
            div.style.display = 'none';
        });
    }

    function validateStudentForm() {
        let isValid = true;
        clearValidationErrors();

        // 1. Mandatory Fields checks
        const mandatory = [
            { field: formStudentId, errorDiv: document.getElementById('valStudentId'), msg: 'Student ID is mandatory' },
            { field: formFullName, errorDiv: document.getElementById('valFullName'), msg: 'Full name is mandatory' },
            { field: formEmailId, errorDiv: document.getElementById('valEmailId'), msg: 'Email ID is mandatory' },
            { field: formPhoneNumber, errorDiv: document.getElementById('valPhoneNumber'), msg: 'Phone number is mandatory' },
            { field: formDepartment, errorDiv: document.getElementById('valDepartment'), msg: 'Department is mandatory' },
            { field: formCourseName, errorDiv: document.getElementById('valCourseName'), msg: 'Course name is mandatory' },
            { field: formAddress, errorDiv: document.getElementById('valAddress'), msg: 'Address is mandatory' }
        ];

        mandatory.forEach(item => {
            if (!item.field.value || !item.field.value.trim()) {
                showFieldValidationError(item.field, item.errorDiv, item.msg);
                isValid = false;
            }
        });

        // 2. Email format validation
        if (formEmailId.value && formEmailId.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formEmailId.value.trim())) {
                showFieldValidationError(formEmailId, document.getElementById('valEmailId'), 'Email format must be valid (e.g. name@domain.com)');
                isValid = false;
            }
        }

        // 3. Phone number validation (digits check between 10 and 15)
        if (formPhoneNumber.value && formPhoneNumber.value.trim()) {
            const phoneRegex = /^[0-9]{10,15}$/;
            if (!phoneRegex.test(formPhoneNumber.value.trim())) {
                showFieldValidationError(formPhoneNumber, document.getElementById('valPhoneNumber'), 'Phone number must be between 10 and 15 numeric digits');
                isValid = false;
            }
        }

        return isValid;
    }

    function showFieldValidationError(field, errorDiv, message) {
        field.classList.add('is-invalid');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }

    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateStudentForm()) {
            showToast('Please correct validation errors on the form.', 'warning');
            return;
        }

        // Prepare payload
        const payload = {
            studentId: formStudentId.value.trim(),
            fullName: formFullName.value.trim(),
            emailId: formEmailId.value.trim(),
            phoneNumber: formPhoneNumber.value.trim(),
            department: formDepartment.value,
            courseName: formCourseName.value.trim(),
            address: formAddress.value.trim()
        };

        const dbIdVal = studentDbId.value;
        const isEditMode = !!dbIdVal;
        
        let url = STUDENTS_URL;
        let method = 'POST';

        if (isEditMode) {
            url += `/${dbIdVal}`;
            method = 'PUT';
            payload.id = dbIdVal; // Include ID in body for JPA update
        }

        // Show loading state
        saveStudentBtn.disabled = true;
        saveStudentBtn.querySelector('span').textContent = 'Saving...';

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                showToast(
                    isEditMode 
                        ? 'Student record updated successfully!' 
                        : 'New student enrolled successfully!',
                    'success'
                );
                // Close modal and reload
                closeModal(studentModal);
                loadStudents(searchBar.value.trim());
            } else {
                const errorData = await response.json();
                
                // If it is a duplicate key or validation error, let's map it nicely
                if (errorData.errors) {
                    // Validation errors mapped field-wise
                    Object.keys(errorData.errors).forEach(field => {
                        const errorMsg = errorData.errors[field];
                        if (field === 'studentId') showFieldValidationError(formStudentId, document.getElementById('valStudentId'), errorMsg);
                        else if (field === 'fullName') showFieldValidationError(formFullName, document.getElementById('valFullName'), errorMsg);
                        else if (field === 'emailId') showFieldValidationError(formEmailId, document.getElementById('valEmailId'), errorMsg);
                        else if (field === 'phoneNumber') showFieldValidationError(formPhoneNumber, document.getElementById('valPhoneNumber'), errorMsg);
                        else if (field === 'department') showFieldValidationError(formDepartment, document.getElementById('valDepartment'), errorMsg);
                        else if (field === 'courseName') showFieldValidationError(formCourseName, document.getElementById('valCourseName'), errorMsg);
                        else if (field === 'address') showFieldValidationError(formAddress, document.getElementById('valAddress'), errorMsg);
                    });
                    showToast('Backend validation failed. Please check form entries.', 'warning');
                } else {
                    // Business exception message (e.g. Duplicate entries)
                    const errMsg = errorData.message || 'Failed to save student record';
                    if (errMsg.includes('Student ID')) {
                        showFieldValidationError(formStudentId, document.getElementById('valStudentId'), errMsg);
                    } else if (errMsg.includes('Email ID')) {
                        showFieldValidationError(formEmailId, document.getElementById('valEmailId'), errMsg);
                    } else if (errMsg.includes('Phone number')) {
                        showFieldValidationError(formPhoneNumber, document.getElementById('valPhoneNumber'), errMsg);
                    }
                    showToast(errMsg, 'danger');
                }
            }
        } catch (error) {
            console.error('Save record error:', error);
            showToast('Unable to connect to server to save changes.', 'danger');
        } finally {
            saveStudentBtn.disabled = false;
            saveStudentBtn.querySelector('span').textContent = 'Save Record';
        }
    });

    // ==========================================
    // ACTION TRIGGERS & MODAL UTILITIES
    // ==========================================

    // Open Student Modal for enrollment
    openAddStudentModal.addEventListener('click', () => {
        studentForm.reset();
        studentDbId.value = '';
        formStudentId.disabled = false; // Allow entering ID for new
        modalTitle.textContent = 'Enrol New Student';
        clearValidationErrors();
        openModal(studentModal);
    });

    // Edit details
    function openEditForm(dbId) {
        const student = studentsCache.find(s => s.id == dbId);
        if (!student) {
            showToast('Student data not found in cache.', 'warning');
            return;
        }

        // Fill inputs
        studentDbId.value = student.id;
        formStudentId.value = student.studentId;
        formStudentId.disabled = true; // Block editing Unique Student ID (standards)
        formFullName.value = student.fullName;
        formEmailId.value = student.emailId;
        formPhoneNumber.value = student.phoneNumber;
        formDepartment.value = student.department;
        formCourseName.value = student.courseName;
        formAddress.value = student.address;

        modalTitle.textContent = 'Edit Student Details';
        clearValidationErrors();
        openModal(studentModal);
    }

    // View Profile Details
    function openDetails(dbId) {
        const student = studentsCache.find(s => s.id == dbId);
        if (!student) {
            showToast('Profile not found in cache.', 'warning');
            return;
        }

        detStudentId.textContent = student.studentId;
        detFullName.textContent = student.fullName;
        detEmailId.textContent = student.emailId;
        detPhoneNumber.textContent = student.phoneNumber;
        detDepartment.textContent = student.department;
        detCourseName.textContent = student.courseName;
        detAddress.textContent = student.address;
        
        if (student.createdAt) {
            const date = new Date(student.createdAt);
            detCreatedAt.textContent = date.toLocaleString();
        } else {
            detCreatedAt.textContent = 'N/A';
        }

        openModal(detailsModal);
    }

    // Delete Record
    function openDeleteConfirm(dbId) {
        const student = studentsCache.find(s => s.id == dbId);
        if (!student) {
            showToast('Record not found in cache.', 'warning');
            return;
        }

        activeDeleteId = dbId;
        deleteStudentNameText.textContent = student.fullName;
        deleteStudentIdText.textContent = student.studentId;

        openModal(deleteConfirmModal);
    }

    confirmDeleteBtn.addEventListener('click', async () => {
        if (!activeDeleteId) return;

        try {
            const response = await fetch(`${STUDENTS_URL}/${activeDeleteId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                showToast('Student record deleted successfully.', 'success');
                closeModal(deleteConfirmModal);
                loadStudents(searchBar.value.trim());
            } else {
                const data = await response.json();
                showToast(data.message || 'Failed to delete student record.', 'danger');
            }
        } catch (error) {
            console.error('Delete error:', error);
            showToast('Unable to connect to server to delete record.', 'danger');
        } finally {
            activeDeleteId = null;
        }
    });

    // Modal UI Handlers
    function openModal(modalEl) {
        modalEl.classList.add('active');
        document.body.style.overflow = 'hidden'; // Block scroll
    }

    function closeModal(modalEl) {
        modalEl.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    }

    // Close Modal triggers
    closeStudentModal.addEventListener('click', () => closeModal(studentModal));
    cancelStudentModal.addEventListener('click', () => closeModal(studentModal));
    
    closeDetailsModal.addEventListener('click', () => closeModal(detailsModal));
    closeDetailsModalBtn.addEventListener('click', () => closeModal(detailsModal));
    
    closeDeleteConfirmModal.addEventListener('click', () => closeModal(deleteConfirmModal));
    cancelDeleteConfirmModal.addEventListener('click', () => closeModal(deleteConfirmModal));

    // Close on overlay clicking
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal(e.target);
        }
    });

    // ==========================================
    // SIDEBAR & THEME SETTINGS TOGGLES
    // ==========================================

    // Responsive Sidebar Switcher (guarded)
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024 && !sidebar.contains(e.target) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }

    // Light/Dark theme Switcher
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Theme switched to ${newTheme} mode.`, 'info');
    });

    // ==========================================
    // UTILITY ENGINE
    // ==========================================

    function escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Start App
    initTheme();
    checkAuthSession();
});
