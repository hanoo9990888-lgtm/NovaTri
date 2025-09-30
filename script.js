document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            const isExpanded = mobileMenu.classList.contains('active');
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
            
            if (isExpanded) {
                mobileMenuToggle.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
            } else {
                mobileMenuToggle.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                `;
            }
        });
    }

    // Security measures
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('selectstart', e => e.preventDefault());
    document.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey && ['s', 'u'].includes(e.key)) || 
            e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key))) {
            e.preventDefault();
        }
    });

    // Service selection
    const serviceButtons = document.querySelectorAll('.service-select-btn');
    const formSection = document.getElementById('formSection');
    const backToServicesBtn = document.getElementById('backToServices');
    const serviceTypeInput = document.getElementById('serviceType');
    const formTitle = document.getElementById('formTitle');
    const formSubtitle = document.getElementById('formSubtitle');
    
    const contactRadios = document.querySelectorAll('input[name="preferredContact"]');
    const emailField = document.getElementById('emailField');
    const instagramField = document.getElementById('instagramField');
    const whatsappField = document.getElementById('whatsappField');
    
    const occasionTypeGroup = document.getElementById('occasionTypeGroup');
    const occasionDateGroup = document.getElementById('occasionDateGroup');
    const descriptionLabel = document.getElementById('descriptionLabel');
    const descriptionTextarea = document.getElementById('description');
    
    const requestForm = document.getElementById('requestForm');
    const submitBtn = document.getElementById('submitBtn');
    
    const serviceTitles = {
        'web': 'تصميم صفحات ويب تفاعلية',
        '3d': 'تصميم إعلان ثلاثي الأبعاد',
        'invitations': 'تصميم دعوات إلكترونية'
    };
    
    const serviceSubtitles = {
        'web': 'صفحات ويب حديثة وتفاعلية مصممة خصيصًا لمناسباتك الخاصة',
        '3d': 'إعلانات مذهلة ثلاثية الأبعاد لجذب الانتباه وتعزيز حضورك الرقمي',
        'invitations': 'دعوات إلكترونية أنيقة وتفاعلية لجميع المناسبات'
    };
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            serviceTypeInput.value = service;
            formTitle.textContent = serviceTitles[service];
            formSubtitle.textContent = serviceSubtitles[service];
            
            if (service === '3d') {
                occasionTypeGroup.style.display = 'none';
                occasionDateGroup.style.display = 'none';
                descriptionLabel.textContent = 'وصف الإعلان المطلوب *';
                descriptionTextarea.placeholder = 'صف لي الإعلان الذي تريده، الألوان المفضلة، العناصر التي تريد تضمينها، وقم بإرسال صور للمنتج الذي تريد الإعلان عنه...';
            } else {
                occasionTypeGroup.style.display = 'block';
                occasionDateGroup.style.display = 'block';
                descriptionLabel.textContent = 'وصف التصميم المطلوب *';
                descriptionTextarea.placeholder = 'صف لي التصميم الذي تريده، الألوان المفضلة، العناصر التي تريد تضمينها، أي ملاحظات خاصة...';
            }
            
            formSection.style.display = 'block';
            document.querySelector('.service-selection').style.display = 'none';
            window.scrollTo(0, 0);
        });
    });
    
    backToServicesBtn.addEventListener('click', function() {
        formSection.style.display = 'none';
        document.querySelector('.service-selection').style.display = 'block';
        window.scrollTo(0, 0);
        
        requestForm.reset();
        clearAllErrors();
        
        occasionTypeGroup.style.display = 'block';
        occasionDateGroup.style.display = 'block';
        descriptionLabel.textContent = 'وصف التصميم المطلوب *';
        descriptionTextarea.placeholder = 'صف لي التصميم الذي تريده، الألوان المفضلة، العناصر التي تريد تضمينها، أي ملاحظات خاصة...';
    });
    
    contactRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const value = this.value;
            emailField.style.display = value === 'email' ? 'block' : 'none';
            instagramField.style.display = value === 'instagram' ? 'block' : 'none';
            whatsappField.style.display = value === 'whatsapp' ? 'block' : 'none';
            
            if (value !== 'email') clearError('emailError');
            if (value !== 'instagram') clearError('instagramError');
            if (value !== 'whatsapp') clearError('whatsappError');
        });
    });
    
    requestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const formData = collectFormData();
            redirectToContact(formData);
        }
    });
    
    function validateForm() {
        let isValid = true;
        clearAllErrors();
        
        const name = document.getElementById('name').value.trim();
        if (!name) {
            showError('nameError', 'الاسم الكامل مطلوب');
            isValid = false;
        }
        
        const preferredContact = document.querySelector('input[name="preferredContact"]:checked').value;
        if (preferredContact === 'email') {
            const email = document.getElementById('email').value.trim();
            if (!email) {
                showError('emailError', 'البريد الإلكتروني مطلوب');
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showError('emailError', 'يرجى إدخال بريد إلكتروني صحيح');
                isValid = false;
            }
        } else if (preferredContact === 'instagram') {
            const instagram = document.getElementById('instagram').value.trim();
            if (!instagram) {
                showError('instagramError', 'اسم حساب الانستقرام مطلوب');
                isValid = false;
            } else if (!/^[a-zA-Z0-9._]{1,30}$/.test(instagram)) {
                showError('instagramError', 'يرجى إدخال اسم مستخدم صحيح (بدون @)');
                isValid = false;
            }
        } else if (preferredContact === 'whatsapp') {
            const whatsapp = document.getElementById('whatsapp').value.trim();
            if (!whatsapp) {
                showError('whatsappError', 'رقم واتساب مطلوب');
                isValid = false;
            } else if (!/^[\+]?[0-9\s\-\(\)]{10,15}$/.test(whatsapp) || whatsapp.replace(/\D/g, '').length < 10) {
                showError('whatsappError', 'يرجى إدخال رقم واتساب صحيح');
                isValid = false;
            }
        }
        
        const serviceType = serviceTypeInput.value;
        if (serviceType !== '3d') {
            const occasionType = document.getElementById('occasionType').value;
            if (!occasionType) {
                showError('occasionTypeError', 'يرجى اختيار نوع المناسبة');
                isValid = false;
            }
            
            const occasionDate = document.getElementById('occasionDate').value;
            if (!occasionDate) {
                showError('occasionDateError', 'تاريخ المناسبة مطلوب');
                isValid = false;
            } else if (new Date(occasionDate) < new Date()) {
                showError('occasionDateError', 'يرجى اختيار تاريخ مستقبلي');
                isValid = false;
            }
        }
        
        const description = document.getElementById('description').value.trim();
        if (!description) {
            showError('descriptionError', 'الوصف مطلوب');
            isValid = false;
        }
        
        return isValid;
    }
    
    function collectFormData() {
        const service = serviceTypeInput.value;
        const name = document.getElementById('name').value.trim();
        const contactMethod = document.querySelector('input[name="preferredContact"]:checked').value;
        let contactValue = '';
        
        if (contactMethod === 'email') {
            contactValue = document.getElementById('email').value.trim();
        } else if (contactMethod === 'instagram') {
            contactValue = document.getElementById('instagram').value.trim();
        } else if (contactMethod === 'whatsapp') {
            contactValue = document.getElementById('whatsapp').value.trim();
        }
        
        let occasion = '';
        if (service !== '3d') {
            const type = document.getElementById('occasionType').options[document.getElementById('occasionType').selectedIndex].text;
            const date = document.getElementById('occasionDate').value;
            occasion = `المناسبة: ${type} - التاريخ: ${date}`;
        }
        
        const description = document.getElementById('description').value.trim();
        const budget = document.getElementById('budget').value.trim();
        
        return {
            service,
            name,
            contactMethod,
            contactValue,
            occasion,
            description,
            budget
        };
    }
    
    function redirectToContact(data) {
        let subject = `طلب خدمة من NovaTri - ${data.service}`;
        let body = `الاسم: ${data.name}\n`;
        
        if (data.occasion) {
            body += `${data.occasion}\n`;
        }
        
        body += `الوصف: ${data.description}\n`;
        if (data.budget) body += `الميزانية المتوقعة: ${data.budget}\n`;
        body += `\nتم إرسال هذا الطلب عبر موقع NovaTri.`;
        
        if (data.contactMethod === 'email') {
            const mailtoLink = `mailto:joob99ksa2006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoLink;
        } else if (data.contactMethod === 'whatsapp') {
            const message = `مرحباً، ${body}`;
            const whatsappLink = `https://wa.me/966595949096?text=${encodeURIComponent(message)}`;
            window.open(whatsappLink, '_blank');
        } else if (data.contactMethod === 'instagram') {
            window.open('https://instagram.com/programmer_209', '_blank');
            setTimeout(() => {
                if (confirm('تم فتح حسابي على الانستقرام. هل تريد إرسال رسالة مباشرة الآن؟')) {
                    // لا يمكن فتح DM تلقائياً لأسباب أمنية، لذا نطلب من المستخدم يدوياً
                    alert('الرجاء الضغط على "رسالة" في صفحة الانستقرام لإرسال طلبك.');
                }
            }, 1000);
        }
    }
    
    function showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    function clearError(errorId) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    function clearAllErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }
});