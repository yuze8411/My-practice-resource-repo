// DOM元素引用
const avatarInput = document.getElementById('avatarInput');
const avatarPreview = document.getElementById('avatarPreview');
const avatarError = document.getElementById('avatarError');
const nicknameInput = document.getElementById('nickname');
const nicknameError = document.getElementById('nicknameError');
const ipInput = document.getElementById('ip');
const ipError = document.getElementById('ipError');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('passwordError');
const isCertifiedCheckbox = document.getElementById('isCertified');
const certificationContent = document.getElementById('certificationContent');
const certificationInput = document.getElementById('certificationInput');
const certificationError = document.getElementById('certificationError');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const userForm = document.getElementById('userForm');

// IP地址验证函数
function validateIP(inputElement) {
    const ipPattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const isValid = ipPattern.test(inputElement.value);
    
    if (!isValid && inputElement.value.trim() !== '') {
        showError(ipError, inputElement);
    } else {
        hideError(ipError, inputElement);
    }
    
    return isValid;
}

// 邮箱验证函数
function validateEmail(inputElement) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailPattern.test(inputElement.value);
    
    if (!isValid && inputElement.value.trim() !== '') {
        showError(emailError, inputElement);
    } else {
        hideError(emailError, inputElement);
    }
    
    return isValid;
}

// 密码验证函数
function validatePassword(inputElement) {
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,64}$/;
    const isValid = passwordPattern.test(inputElement.value);
    
    if (!isValid && inputElement.value.length > 0) {
        showError(passwordError, inputElement);
    } else {
        hideError(passwordError, inputElement);
    }
    
    return isValid;
}

// 显示错误
function showError(errorElement, inputElement) {
    errorElement.classList.add('visible');
    inputElement.classList.add('error');
}

// 隐藏错误
function hideError(errorElement, inputElement) {
    errorElement.classList.remove('visible');
    inputElement.classList.remove('error');
}

// 头像预览功能
function handleAvatarPreview() {
    if (avatarInput.files && avatarInput.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            avatarPreview.style.backgroundImage = `url('${e.target.result}')`;
            hideError(avatarError, avatarInput);
        }
        
        reader.readAsDataURL(avatarInput.files[0]);
    }
}

// 控制认证输入框显示隐藏
function toggleCertificationInput() {
    if (isCertifiedCheckbox.checked) {
        certificationContent.classList.add('visible');
    } else {
        certificationContent.classList.remove('visible');
        hideError(certificationError, certificationInput);
    }
}

// 提交表单
function handleFormSubmit() {
    // 重置所有错误提示
    document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('visible');
    });
    
    document.querySelectorAll('input, textarea').forEach(el => {
        el.classList.remove('error');
    });
    
    let isValid = true;
    
    // 验证昵称
    if (!nicknameInput.value.trim()) {
        showError(nicknameError, nicknameInput);
        isValid = false;
    }
    
    // 验证IP
    if (!ipInput.value.trim()) {
        showError(ipError, ipInput);
        isValid = false;
    } else if (!validateIP(ipInput)) {
        isValid = false;
    }
    
    // 验证邮箱
    if (!emailInput.value.trim()) {
        showError(emailError, emailInput);
        isValid = false;
    } else if (!validateEmail(emailInput)) {
        isValid = false;
    }
    
    // 验证密码
    if (!passwordInput.value.trim()) {
        showError(passwordError, passwordInput);
        isValid = false;
    } else if (!validatePassword(passwordInput)) {
        isValid = false;
    }
    
    // 验证头像
    if (!avatarInput.files.length) {
        avatarError.classList.add('visible');
        isValid = false;
    }
    
    // 验证认证内容（如果已勾选认证）
    if (isCertifiedCheckbox.checked && (!certificationInput.value.trim())) {
        showError(certificationError, certificationInput);
        isValid = false;
    }
    
    // 处理简介默认值
    if (!document.getElementById('bio').value.trim()) {
        document.getElementById('bio').value = '这个人很懒，什么都没留下';
    }
    
    if (isValid) {
        alert('表单提交成功！');
        // 实际应用中这里应该有真实的提交逻辑
    } else {
        // 滚动到第一个错误字段
        const firstError = document.querySelector('.error-message.visible');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// 模拟关闭弹窗
function closeModal() {
    // 实际应用中这里应该有真实的关闭逻辑
    alert('表单已取消');
}

// 添加事件监听器
function setupEventListeners() {
    avatarInput.addEventListener('change', handleAvatarPreview);
    isCertifiedCheckbox.addEventListener('change', toggleCertificationInput);
    saveBtn.addEventListener('click', handleFormSubmit);
    cancelBtn.addEventListener('click', closeModal);
    
    // 添加输入框聚焦和失焦样式
    document.querySelectorAll('input, textarea').forEach(el => {
        el.addEventListener('focus', () => {
            el.classList.add('focus:ring-2', 'focus:ring-gray-500/30', 'focus:border-gray-500');
        });
        
        el.addEventListener('blur', () => {
            el.classList.remove('focus:ring-2', 'focus:ring-gray-500/30', 'focus:border-gray-500');
        });
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', setupEventListeners);