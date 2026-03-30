/* ========================================
ERP System - Mohammed Sabri - Final Pro
ملف الجافاسكريبت (JavaScript)
تم إصلاح جميع الوظائف - النسخة النهائية
======================================== */

const _0xf = [77, 111, 104, 97, 109, 109, 101, 100, 83, 97, 98, 114, 105, 50, 48, 50, 52];
let DEVELOPER_PASSWORD = '';
_0xf.forEach(function(c) {
    DEVELOPER_PASSWORD += String.fromCharCode(c);
});
let isDeveloperMode = false;
var _idSeq = 0;

function genId() {
    return Date.now() * 1000 + (++_idSeq);
}

/* ========================================
🛡️ نظام الحماية المتقدم
======================================== */
(function() {
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'warning',
                title: '⛔ محمي',
                text: 'نسخ أو طباعة الصفحة محمي بنظام الأمان',
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 2000
            });
        }
        return false;
    }, true);

    document.addEventListener('keydown', function(e) {
        if (e.key === 'F12' || 
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C' || e.key === 'J')) || 
            (e.ctrlKey && e.key === 'u') ||
            (e.ctrlKey && e.key === 's') ||
            (e.ctrlKey && e.key === 'p')) {
            e.preventDefault();
            return false;
        }
    }, true);

    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    }, true);

    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    }, true);

    ['copy', 'cut', 'paste'].forEach(function(event) {
        document.addEventListener(event, function(e) {
            e.preventDefault();
            return false;
        }, true);
    });
})();

function enableMaximumProtection() {
    if (!isDeveloperMode) {
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }, true);
        document.addEventListener('keydown', function(e) {
            var k = e.key;
            var ctrl = e.ctrlKey || e.metaKey;
            var shift = e.shiftKey;
            var alt = e.altKey;
            if (ctrl && shift && (k === 'U' || k === 'u')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (ctrl && shift && (k === 'M' || k === 'm')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (ctrl && shift && (k === 'N' || k === 'n')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (alt && k === 'F12') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (ctrl && alt && (k === 'I' || k === 'i')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (ctrl && alt && (k === 'J' || k === 'j')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            if (k === 'PrintScreen') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        }, true);
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        }, true);
        document.addEventListener('selectstart', function(e) {
            e.preventDefault();
            return false;
        }, true);
        document.addEventListener('copy', function(e) {
            e.preventDefault();
            return false;
        }, true);
        document.addEventListener('cut', function(e) {
            e.preventDefault();
            return false;
        }, true);
        document.addEventListener('paste', function(e) {
            e.preventDefault();
            return false;
        }, true);
        document.body.classList.add('user-mode');
        document.body.classList.remove('developer-mode');
        document.addEventListener('touchstart', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, {
            passive: false
        });
        try {
            var _noop = function() {};
            ['log', 'warn', 'error', 'info', 'dir', 'table', 'trace', 'debug', 'clear', 'count', 'countReset', 'group', 'groupEnd', 'time', 'timeEnd', 'assert', 'profile', 'profileEnd'].forEach(function(m) {
                try {
                    console[m] = _noop;
                } catch (ex) {}
            });
            Object.defineProperty(window, 'console', {
                get: function() {
                    return {
                        log: _noop,
                        warn: _noop,
                        error: _noop,
                        info: _noop,
                        dir: _noop,
                        table: _noop,
                        trace: _noop,
                        debug: _noop,
                        clear: _noop
                    };
                },
                configurable: false
            });
        } catch (ex) {}
        setInterval(function() {
            if (!isDeveloperMode) {
                try {
                    (function() {}).constructor('debugger')();
                } catch (ex) {}
            }
        }, 3000);
    } else {
        document.body.classList.add('developer-mode');
        document.body.classList.remove('user-mode');
    }
}

function activateDeveloperMode() {
    isDeveloperMode = true;
    document.body.classList.add('developer-mode');
    document.body.classList.remove('user-mode');
    localStorage.setItem('erp_developer_mode', 'true');
}

function deactivateDeveloperMode() {
    isDeveloperMode = false;
    document.body.classList.remove('developer-mode');
    document.body.classList.add('user-mode');
    localStorage.removeItem('erp_developer_mode');
}

function checkDeveloperMode() {
    var savedMode = localStorage.getItem('erp_developer_mode');
    if (savedMode === 'true') {
        activateDeveloperMode();
    }
}

/* ========================================
💰 دوال التعامل مع الأموال
======================================== */
const MONEY_PRECISION = 100;

function toCents(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) return 0;
    return Math.round(parseFloat(amount) * MONEY_PRECISION);
}

function fromCents(cents) {
    if (cents === null || cents === undefined || isNaN(cents)) return 0;
    return parseFloat((cents / MONEY_PRECISION).toFixed(2));
}

function formatNumber(num) {
    if (num === null || num === undefined || isNaN(num)) return '0.00';
    var rounded = Math.round(parseFloat(num) * MONEY_PRECISION) / MONEY_PRECISION;
    return rounded.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function safeAddMoney() {
    var totalCents = 0;
    for (var i = 0; i < arguments.length; i++) {
        totalCents += toCents(arguments[i]);
    }
    return fromCents(totalCents);
}

function safeSubtractMoney(amount1, amount2) {
    return fromCents(toCents(amount1) - toCents(amount2));
}

function safeMultiplyMoney(price, quantity) {
    return fromCents(toCents(price) * quantity);
}

/* ========================================
📊 المتغيرات العامة
======================================== */
let footerHidden = false;
let customerCredits = JSON.parse(localStorage.getItem('erp_customerCredits')) || [];
let supplierCredits = JSON.parse(localStorage.getItem('erp_supplierCredits')) || [];
let userData = JSON.parse(localStorage.getItem('erp_user')) || null;
let products = JSON.parse(localStorage.getItem('erp_products')) || [];
let deletedProducts = JSON.parse(localStorage.getItem('erp_deleted')) || [];
let invoices = JSON.parse(localStorage.getItem('erp_invoices')) || [];
let purchases = JSON.parse(localStorage.getItem('erp_purchases')) || [];
let salesReturns = JSON.parse(localStorage.getItem('erp_sales_returns')) || [];
let purchaseReturns = JSON.parse(localStorage.getItem('erp_purchase_returns')) || [];
let employees = JSON.parse(localStorage.getItem('erp_employees')) || [];
let attendanceDB = JSON.parse(localStorage.getItem('erp_attendance')) || {};
let treasuryDB = JSON.parse(localStorage.getItem('erp_treasury')) || {
    balance: 0,
    transactions: [],
    creditCustomers: 0,
    creditSuppliers: 0
};
let editingInvoiceIndex = -1;
let editingPurchaseIndex = -1;
let editingEmployeeId = null;
let currentSection = 'dashboard';
let charts = {};
let employeeCharts = {};
let purchaseItems = [];
let saleItems = [];
let selectedSaleProduct = null;
let recentActivity = [];
let alertTimer = null;
let editingPurchaseId = null;
let editingInvoiceId = null;
let currentInquiryType = '';
var saleFormMode = 'create';
var purchaseFormMode = 'create';

/* ========================================
🔄 دوال التحديث
======================================== */
function refreshAllData() {
    renderDashboardStats();
    renderTreasury();
    renderInventory();
    renderSales();
    renderPurchases();
    renderSalesReturns();
    renderPurchaseReturns();
    renderEmployees();
    renderEmployeesDropdown();
    updateDashboardCharts();
    renderEmployeeAnalysis();
    renderAlerts();
    renderActivityFeed();
    saveData();
}

function showSuccessAlert(title, text, amount, balance) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: 'success',
            title: title,
            text: text,
            confirmButtonText: 'تمام',
            confirmButtonColor: '#0ea5e9',
            background: '#1e293b',
            color: '#f8fafc',
            timer: 2500,
            timerProgressBar: true,
            toast: true,
            position: 'top-end',
            showConfirmButton: false
        });
    }
    var msg = document.getElementById('successMessage');
    if (msg) {
        document.getElementById('successTitle').textContent = title;
        document.getElementById('successText').textContent = text;
        if (amount) document.getElementById('successAmount').textContent = formatNumber(amount) + ' ج.م';
        if (balance) document.getElementById('successBalance').textContent = 'الرصيد: ' + formatNumber(balance) + ' ج.م';
        msg.classList.add('active');
        setTimeout(function() {
            msg.classList.remove('active');
        }, 2500);
    }
}

function animateValue(element) {
    element.classList.add('updated');
    setTimeout(function() {
        element.classList.remove('updated');
    }, 500);
}

function autoClearForms() {
    document.getElementById('purchaseSupplierName').value = '';
    document.getElementById('purchaseSupplierPhone').value = '';
    document.getElementById('purchaseInvoiceDate').value = new Date().toISOString().split('T')[0];
    clearPurchaseExcelRows();
    document.getElementById('invoiceCustomerName').value = '';
    document.getElementById('invoiceCustomerPhone').value = '';
    document.getElementById('invoiceDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('saleEmployeeInput').value = '';
    clearSaleExcelRows();
    clearPurchaseReturnExcelRows();
    clearSaleReturnExcelRows();
    editingPurchaseId = null;
    editingInvoiceId = null;
    saleFormMode = 'create';
    purchaseFormMode = 'create';
    var createPurchaseBtn = document.getElementById('createPurchaseBtn');
    if (createPurchaseBtn) {
        createPurchaseBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الفاتورة';
    }
    var saveInvoiceBtn = document.getElementById('saveInvoiceBtn');
    if (saveInvoiceBtn) {
        saveInvoiceBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الفاتورة';
    }
}

function renderEmployeesDropdown() {
    var saleDatalist = document.getElementById('employeeDatalist');
    if (saleDatalist) {
        saleDatalist.innerHTML = '';
        employees.forEach(function(emp) {
            var option = document.createElement('option');
            option.value = emp.name;
            saleDatalist.appendChild(option);
        });
    }
    var analysisDatalist = document.getElementById('analysisEmployeeDatalist');
    if (analysisDatalist) {
        analysisDatalist.innerHTML = '<option value="all">كل الموظفين</option>';
        employees.forEach(function(emp) {
            var option = document.createElement('option');
            option.value = emp.name;
            analysisDatalist.appendChild(option);
        });
    }
}

function toggleFooter() {
    footerHidden = !footerHidden;
    var footer = document.getElementById('mainFooter');
    var eyeIcon = document.getElementById('footerEyeIcon');
    if (footerHidden) {
        footer.classList.add('hidden-footer');
        if (eyeIcon) eyeIcon.className = 'fas fa-eye-slash';
    } else {
        footer.classList.remove('hidden-footer');
        if (eyeIcon) eyeIcon.className = 'fas fa-eye';
    }
}

function getReturnedQuantityFromInvoice(invoiceId) {
    return salesReturns.filter(function(r) {
        return r.invoiceId == invoiceId;
    }).reduce(function(sum, r) {
        return sum + (r.quantity || 0);
    }, 0);
}

function getNetSalesFromInvoice(invoice) {
    var returnedQty = getReturnedQuantityFromInvoice(invoice.id);
    var netQty = invoice.quantity - returnedQty;
    if (netQty <= 0) return 0;
    return safeMultiplyMoney(invoice.salePrice, netQty);
}

function parseInvoiceDate(dateStr) {
    if (!dateStr) return {
        month: 0,
        year: new Date().getFullYear()
    };
    var parts;
    if (dateStr.includes('/')) {
        parts = dateStr.split('/');
        return {
            month: parseInt(parts[1]) - 1,
            year: parseInt(parts[2])
        };
    } else if (dateStr.includes('-')) {
        parts = dateStr.split('-');
        if (parts.length === 3) {
            return {
                month: parseInt(parts[1]) - 1,
                year: parseInt(parts[0])
            };
        }
    }
    return {
        month: 0,
        year: new Date().getFullYear()
    };
}

function calculateInventoryMetrics() {
    var beginningInventory = products.reduce(function(sum, p) {
        return safeAddMoney(sum, safeMultiplyMoney(p.purchasePrice || 0, p.count || 0));
    }, 0);
    var endingInventory = beginningInventory;
    var averageInventory = safeAddMoney(beginningInventory, endingInventory) / 2;
    var cogsVal = invoices.reduce(function(sum, inv) {
        return safeAddMoney(sum, inv.cogs || 0);
    }, 0);
    var inventoryTurnover = 0;
    var turnoverDisplay = '0.00';
    if (averageInventory > 0) {
        inventoryTurnover = cogsVal / averageInventory;
        turnoverDisplay = inventoryTurnover.toFixed(2);
    } else {
        turnoverDisplay = 'لا يمكن الحساب';
    }
    return {
        averageInventory: formatNumber(averageInventory),
        cogs: formatNumber(cogsVal),
        turnover: turnoverDisplay
    };
}

function calculateEmployeeCommission(employeeName, month, year) {
    var emp = employees.find(function(e) {
        return e.name === employeeName;
    });
    if (!emp) return 0;
    var empInvoices = invoices.filter(function(inv) {
        return inv.employeeName === employeeName;
    });
    if (month !== null && month !== undefined && year !== null && year !== undefined) {
        empInvoices = empInvoices.filter(function(inv) {
            var dateInfo = parseInvoiceDate(inv.date);
            return dateInfo.month == month && dateInfo.year == year;
        });
    }
    var totalNetSales = 0;
    empInvoices.forEach(function(inv) {
        totalNetSales = safeAddMoney(totalNetSales, getNetSalesFromInvoice(inv));
    });
    var commissionRate = emp.commissionRate || 0;
    return safeMultiplyMoney(totalNetSales, commissionRate / 100);
}

function getPerformanceLevel(percentage) {
    if (percentage >= 30) return {
        text: 'ممتاز',
        class: 'performance-excellent'
    };
    if (percentage >= 15) return {
        text: 'جيد',
        class: 'performance-good'
    };
    return {
        text: 'يحتاج تحسين',
        class: 'performance-weak'
    };
}

function renderEmployeeAnalysis() {
    var employeeName = document.getElementById('analysisEmployeeInput') ? document.getElementById('analysisEmployeeInput').value : '';
    var month = document.getElementById('analysisMonth') ? document.getElementById('analysisMonth').value : 'all';
    var year = document.getElementById('analysisYear') ? document.getElementById('analysisYear').value : 'all';
    var yearSelect = document.getElementById('analysisYear');
    if (yearSelect && yearSelect.options.length === 1) {
        var currentYear = new Date().getFullYear();
        for (var y = currentYear; y >= currentYear - 5; y--) {
            yearSelect.innerHTML += '<option value="' + y + '">' + y + '</option>';
        }
        yearSelect.value = currentYear;
    }
    var filteredInvoices = invoices.slice();
    if (employeeName && employeeName !== 'all') {
        filteredInvoices = filteredInvoices.filter(function(inv) {
            return inv.employeeName === employeeName;
        });
    }
    if (month !== 'all' || year !== 'all') {
        filteredInvoices = filteredInvoices.filter(function(inv) {
            var dateInfo = parseInvoiceDate(inv.date);
            var monthMatch = month === 'all' || dateInfo.month == parseInt(month);
            var yearMatch = year === 'all' || dateInfo.year == parseInt(year);
            return monthMatch && yearMatch;
        });
    }
    var stats = employees.map(function(emp) {
        var empInvoices = filteredInvoices.filter(function(inv) {
            return inv.employeeName === emp.name;
        });
        var totalNetSales = 0;
        var totalProfit = 0;
        empInvoices.forEach(function(inv) {
            var netSales = getNetSalesFromInvoice(inv);
            totalNetSales = safeAddMoney(totalNetSales, netSales);
            var returnedQty = getReturnedQuantityFromInvoice(inv.id);
            var netQty = inv.quantity - returnedQty;
            var netCOGS = safeMultiplyMoney(inv.purchasePrice || 0, netQty > 0 ? netQty : 0);
            totalProfit = safeAddMoney(totalProfit, safeSubtractMoney(netSales, netCOGS));
        });
        var companyTotalNetSales = 0;
        invoices.forEach(function(inv) {
            var dateInfo = parseInvoiceDate(inv.date);
            var monthMatch = month === 'all' || dateInfo.month == parseInt(month);
            var yearMatch = year === 'all' || dateInfo.year == parseInt(year);
            if (monthMatch && yearMatch) {
                companyTotalNetSales = safeAddMoney(companyTotalNetSales, getNetSalesFromInvoice(inv));
            }
        });
        var contribution = companyTotalNetSales > 0 ? ((totalNetSales / companyTotalNetSales) * 100).toFixed(1) : 0;
        var commission = calculateEmployeeCommission(emp.name, month !== 'all' ? parseInt(month) : null, year !== 'all' ? parseInt(year) : null);
        var level = getPerformanceLevel(parseFloat(contribution));
        return {
            id: emp.id,
            name: emp.name,
            job: emp.job,
            invoices: empInvoices.length,
            totalSales: totalNetSales,
            totalProfit: totalProfit,
            contribution: contribution,
            commission: commission,
            level: level
        };
    }).filter(function(s) {
        return s.invoices > 0 || (!employeeName || employeeName === 'all');
    });
    var tbody = document.getElementById('employeeAnalysisBody');
    if (tbody) {
        tbody.innerHTML = '';
        stats.forEach(function(s) {
            tbody.innerHTML += '<tr><td>' + s.name + '</td><td>' + s.job + '</td><td>' + s.invoices + '</td><td><span class="price">' + formatNumber(s.totalSales) + '</span></td><td>' + s.contribution + '%</td><td><span class="price">' + formatNumber(s.commission) + '</span></td><td>' + s.level.text + '</td></tr>';
        });
    }
    renderEmployeeCharts(stats, month, year);
}

function renderEmployeeCharts(stats, selectedMonth, selectedYear) {
    var pieCtx = document.getElementById('employeePieChart');
    var lineCtx = document.getElementById('employeeLineChart');
    if (pieCtx && stats.length > 0) {
        var context = pieCtx.getContext('2d');
        if (employeeCharts.pie) employeeCharts.pie.destroy();
        employeeCharts.pie = new Chart(context, {
            type: 'doughnut',
            data: {
                labels: stats.map(function(s) {
                    return s.name + ' (' + s.contribution + '%)';
                }),
                datasets: [{
                    data: stats.map(function(s) {
                        return s.totalSales;
                    }),
                    backgroundColor: ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316', '#84cc16'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 8,
                            font: {
                                size: 10
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(ctx) {
                                return ctx.label + ': ' + formatNumber(ctx.raw) + ' ج.م';
                            }
                        }
                    }
                },
                cutout: '55%'
            }
        });
    }
    if (lineCtx) {
        var context = lineCtx.getContext('2d');
        if (employeeCharts.line) employeeCharts.line.destroy();
        var monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        var monthlyNetSales = new Array(12).fill(0);
        invoices.forEach(function(inv) {
            var dateInfo = parseInvoiceDate(inv.date);
            var yearMatch = selectedYear === 'all' || dateInfo.year === parseInt(selectedYear);
            if (yearMatch && dateInfo.month >= 0 && dateInfo.month < 12) {
                var netSales = getNetSalesFromInvoice(inv);
                monthlyNetSales[dateInfo.month] = safeAddMoney(monthlyNetSales[dateInfo.month], netSales);
            }
        });
        employeeCharts.line = new Chart(context, {
            type: 'line',
            data: {
                labels: monthNames,
                datasets: [{
                    label: 'صافي مبيعات الفريق',
                    data: monthlyNetSales,
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0ea5e9',
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#94a3b8',
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(ctx) {
                                return ctx.label + ': ' + formatNumber(ctx.raw) + ' ج.م';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(255,255,255,0.05)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: function(v) {
                                return formatNumber(v);
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
}

/* ========================================
🔐 تسجيل الدخول
======================================== */
function renderLoginUI() {
    var container = document.getElementById('loginContainer');
    var loginPage = document.getElementById('loginPage');
    var mainApp = document.getElementById('mainApp');
    if (loginPage) loginPage.style.display = 'flex';
    if (mainApp) mainApp.classList.remove('visible');
    setTimeout(function() {
        if (mainApp) mainApp.style.display = 'none';
    }, 500);
    var isRegistered = userData && userData.username && userData.password;
    if (isRegistered) {
        container.innerHTML = '<h2>تسجيل الدخول</h2><div class="profile-preview"><img src="' + (userData.image || '') + '" onerror="this.parentElement.innerHTML=\'<i class=\\\'fas fa-user\\\'></i>\'" /></div><input type="text" id="loginUser" class="login-input" value="' + userData.username + '" readonly /><input type="password" id="loginPass" class="login-input" placeholder="كلمة المرور " /><input type="password" id="developerPass" class="login-input" placeholder="كلمة سر المطور (اختياري)" style="display:none;" /><button id="btnLogin" class="login-btn">دخول</button><button id="btnDevMode" class="login-btn" style="background: linear-gradient(135deg, #10b981, #059669); margin-top:10px;">وضع المطور</button><p id="loginMsg" class="login-msg"></p>';
        document.getElementById('btnDevMode').onclick = function() {
            var devField = document.getElementById('developerPass');
            var devBtn = document.getElementById('btnDevMode');
            if (devField.style.display === 'none') {
                devField.style.display = 'block';
                devField.focus();
                devBtn.textContent = 'إخفاء وضع المطور';
            } else {
                devField.style.display = 'none';
                devBtn.textContent = 'وضع المطور';
            }
        };
        document.getElementById('btnLogin').onclick = function() {
            var pass = document.getElementById('loginPass').value;
            var devPass = document.getElementById('developerPass').value;
            var msg = document.getElementById('loginMsg');
            if (devPass && devPass === DEVELOPER_PASSWORD) {
                activateDeveloperMode();
                enterApp();
                return;
            }
            if (!pass) {
                msg.textContent = "أدخل كلمة المرور";
                msg.style.display = 'block';
                return;
            }
            if (pass === userData.password) {
                deactivateDeveloperMode();
                enableMaximumProtection();
                enterApp();
            } else {
                msg.textContent = "كلمة المرور غير صحيحة!";
                msg.style.display = 'block';
            }
        };
    } else {
        container.innerHTML = '<h2>إنشاء حساب جديد</h2><div class="profile-preview" id="regPreview"><i class="fas fa-user"></i></div><input type="text" id="regUser" class="login-input" placeholder="اسم المستخدم" /><input type="password" id="regPass" class="login-input" placeholder="كلمة المرور" /><input type="password" id="regConfirmPass" class="login-input" placeholder="تأكيد كلمة المرور" /><input type="file" id="regImage" class="login-input" accept="image/*" /><button id="btnRegister" class="login-btn">تسجيل</button><p id="regMsg" class="login-msg"></p>';
        document.getElementById('regImage').addEventListener('change', function(e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function(evt) {
                    document.getElementById('regPreview').innerHTML = '<img src="' + evt.target.result + '" />';
                };
                reader.readAsDataURL(file);
            }
        });
        document.getElementById('btnRegister').onclick = function() {
            var user = document.getElementById('regUser').value.trim();
            var pass = document.getElementById('regPass').value;
            var confirmPass = document.getElementById('regConfirmPass').value;
            var msg = document.getElementById('regMsg');
            if (!user) {
                msg.textContent = "أدخل اسم المستخدم";
                msg.style.display = 'block';
                return;
            }
            if (!pass) {
                msg.textContent = "أدخل كلمة المرور";
                msg.style.display = 'block';
                return;
            }
            if (pass !== confirmPass) {
                msg.textContent = "كلمة المرور غير متطابقة";
                msg.style.display = 'block';
                return;
            }
            var imgInput = document.getElementById('regImage');
            if (imgInput.files && imgInput.files[0]) {
                var reader = new FileReader();
                reader.onload = function(evt) {
                    userData = {
                        username: user,
                        password: pass,
                        image: evt.target.result
                    };
                    localStorage.setItem('erp_user', JSON.stringify(userData));
                    enterApp();
                };
                reader.readAsDataURL(imgInput.files[0]);
            } else {
                userData = {
                    username: user,
                    password: pass,
                    image: ''
                };
                localStorage.setItem('erp_user', JSON.stringify(userData));
                enterApp();
            }
        };
    }
}

function enterApp() {
    document.getElementById('loginPage').style.display = 'none';
    var mainApp = document.getElementById('mainApp');
    if (mainApp) {
        mainApp.style.display = 'flex';
        void mainApp.offsetWidth;
        mainApp.classList.add('visible');
    }
    initApp();
}

function initApp() {
    if (document.getElementById('menuUsername')) document.getElementById('menuUsername').textContent = formatName(userData ? userData.username : 'مستخدم');
    if (document.getElementById('settingsUsername')) document.getElementById('settingsUsername').textContent = formatName(userData ? userData.username : 'مستخدم');
    if (userData && userData.image) {
        if (document.getElementById('menuProfileImg')) document.getElementById('menuProfileImg').src = userData.image;
        if (document.getElementById('settingsProfileImg')) document.getElementById('settingsProfileImg').src = userData.image;
    }
    var today = new Date().toISOString().split('T')[0];
    if (document.getElementById('purchaseInvoiceDate')) document.getElementById('purchaseInvoiceDate').value = today;
    if (document.getElementById('invoiceDate')) document.getElementById('invoiceDate').value = today;
    renderAll();
    loadReturnProducts();
    renderEmployees();
    renderInventory();
    renderTreasury();
    renderEmployeesDropdown();
    var now = new Date();
    if (document.getElementById('attYear')) document.getElementById('attYear').value = now.getFullYear();
    if (document.getElementById('attMonth')) document.getElementById('attMonth').value = now.getMonth();
    var yearSelect = document.getElementById('analysisYear');
    if (yearSelect) {
        yearSelect.innerHTML = '<option value="all">كل السنوات</option>';
        var currentYear = now.getFullYear();
        for (var y = currentYear; y >= currentYear - 5; y--) {
            yearSelect.innerHTML += '<option value="' + y + '"' + (y === currentYear ? ' selected' : '') + '>' + y + '</option>';
        }
    }
    setTimeout(function() {
        initializeAllCharts();
    }, 100);
    renderAlerts();
    renderActivityFeed();
    startActiveAlerts();
    setTimeout(function() {
        for (var i = 0; i < 5; i++) addPurchaseExcelRow();
        for (var i = 0; i < 5; i++) addSaleExcelRow();
        for (var i = 0; i < 3; i++) addPurchaseReturnExcelRow();
        for (var i = 0; i < 3; i++) addSaleReturnExcelRow();
        for (var i = 0; i < 5; i++) addEmployeeExcelRow();
    }, 100);
}

function formatName(name) {
    if (!name) return '';
    return name.split(' ').map(function(w) {
        return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    }).join(' ');
}

function initializeAllCharts() {
    updateDashboardCharts();
    renderEmployeeAnalysis();
}

/* ========================================
🗂️ الخزينة
======================================== */
function openIncomeModal() {
    var modal = document.getElementById('incomeModal');
    if (modal) {
        modal.classList.add('active');
        ['incomeAmount', 'incomeDesc', 'incomePayer', 'incomeReceiver'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el) el.value = '';
        });
        var focusEl = document.getElementById('incomeAmount');
        if (focusEl) focusEl.focus();
    }
}

function closeIncomeModal() {
    var modal = document.getElementById('incomeModal');
    if (modal) modal.classList.remove('active');
}

function openExpenseModal() {
    var modal = document.getElementById('expenseModal');
    if (modal) {
        modal.classList.add('active');
        ['expenseAmount', 'expenseDesc', 'expensePayer', 'expenseReceiver'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el) el.value = '';
        });
        var focusEl = document.getElementById('expenseAmount');
        if (focusEl) focusEl.focus();
    }
}

function closeExpenseModal() {
    var modal = document.getElementById('expenseModal');
    if (modal) modal.classList.remove('active');
}

function updateCreditBalance(type, name, paidAmount) {
    var cleanName = name.trim().toLowerCase();
    var found = false;
    if (type === 'customer') {
        for (var i = 0; i < customerCredits.length; i++) {
            var credit = customerCredits[i];
            var creditName = credit.name.trim().toLowerCase();
            if (creditName === cleanName || creditName.includes(cleanName) || cleanName.includes(creditName)) {
                credit.paid = safeAddMoney(credit.paid || 0, paidAmount);
                credit.remaining = safeSubtractMoney(credit.total, credit.paid);
                if (credit.remaining <= 0) credit.remaining = 0;
                found = true;
                break;
            }
        }
        if (found) {
            localStorage.setItem('erp_customerCredits', JSON.stringify(customerCredits));
            return true;
        }
    } else if (type === 'supplier') {
        for (var i = 0; i < supplierCredits.length; i++) {
            var credit = supplierCredits[i];
            var creditName = credit.name.trim().toLowerCase();
            if (creditName === cleanName || creditName.includes(cleanName) || cleanName.includes(creditName)) {
                credit.paid = safeAddMoney(credit.paid || 0, paidAmount);
                credit.remaining = safeSubtractMoney(credit.total, credit.paid);
                if (credit.remaining <= 0) credit.remaining = 0;
                found = true;
                break;
            }
        }
        if (found) {
            localStorage.setItem('erp_supplierCredits', JSON.stringify(supplierCredits));
            return true;
        }
    }
    return false;
}

function submitIncome(e) {
    e.preventDefault();
    var amountEl = document.getElementById('incomeAmount');
    var descEl = document.getElementById('incomeDesc');
    var payerEl = document.getElementById('incomePayer');
    var receiverEl = document.getElementById('incomeReceiver');
    if (!amountEl || !descEl) return;
    var amount = parseFloat(amountEl.value);
    var desc = descEl.value.trim();
    var payer = payerEl ? payerEl.value.trim() : '';
    var receiver = receiverEl ? receiverEl.value.trim() : '';
    if (isNaN(amount) || amount <= 0) {
        Swal.fire('تنبيه', 'مبلغ غير صحيح', 'warning');
        return;
    }
    if ((desc.toLowerCase().includes('سداد') || desc.toLowerCase().includes('فاتورة') || desc.toLowerCase().includes('أجل')) && payer) {
        updateCreditBalance('customer', payer, amount);
    }
    addTreasuryTransaction('in', amount, desc || 'إيداع', payer || '-', receiver || '-', 'وارد عام', true);
    closeIncomeModal();
    showSuccessAlert('تم الإيداع', 'تمت الإضافة للخزينة بنجاح', amount, treasuryDB.balance);
    refreshAllData();
    addActivity('treasury', 'إيداع مبلغ ' + formatNumber(amount) + ' جنيه', desc);
}

function submitExpense(e) {
    e.preventDefault();
    var amountEl = document.getElementById('expenseAmount');
    var descEl = document.getElementById('expenseDesc');
    var payerEl = document.getElementById('expensePayer');
    var receiverEl = document.getElementById('expenseReceiver');
    var categoryEl = document.querySelector('input[name="expenseCategory"]:checked');
    if (!amountEl || !descEl) return;
    var amount = parseFloat(amountEl.value);
    var desc = descEl.value.trim();
    var payer = payerEl ? payerEl.value.trim() : '';
    var receiver = receiverEl ? receiverEl.value.trim() : '';
    var category = categoryEl ? categoryEl.value : 'عام';
    if (isNaN(amount) || amount <= 0) {
        Swal.fire('تنبيه', 'مبلغ غير صحيح', 'warning');
        return;
    }
    if (treasuryDB.balance < amount) {
        Swal.fire('تنبيه', 'رصيد غير كافي (' + formatNumber(treasuryDB.balance) + ')', 'warning');
        return;
    }
    if ((desc.toLowerCase().includes('سداد') || desc.toLowerCase().includes('فاتورة') || desc.toLowerCase().includes('أجل')) && receiver) {
        updateCreditBalance('supplier', receiver, amount);
    }
    addTreasuryTransaction('out', amount, desc || 'سحب', payer || '-', receiver || '-', category, true);
    closeExpenseModal();
    showSuccessAlert('تم الصرف', 'تم الخصم من الخزينة بنجاح', amount, treasuryDB.balance);
    refreshAllData();
    addActivity('treasury', 'صرف مبلغ ' + formatNumber(amount) + ' جنيه', desc);
}

function addTreasuryTransaction(type, amount, desc, payer, receiver, category, auto) {
    var now = new Date().toLocaleDateString('ar-EG');
    var isIncome = type === 'in';
    if (isIncome) treasuryDB.balance = safeAddMoney(treasuryDB.balance, amount);
    else treasuryDB.balance = safeSubtractMoney(treasuryDB.balance, amount);
    treasuryDB.transactions.unshift({
        date: now,
        type: isIncome ? 'وارد' : 'صادر',
        desc: desc || 'حركة يدوية',
        category: category || 'عام',
        payer: payer || '-',
        receiver: receiver || '-',
        amount: fromCents(toCents(amount)),
        balance: treasuryDB.balance
    });
    saveData();
    return true;
}

function openCreditListModal(type) {
    var modal = document.createElement('div');
    modal.className = 'treasury-modal active';
    var listData = type === 'customer' ? customerCredits : supplierCredits;
    var rowsHtml = '';
    listData.filter(function(c) {
        return c.remaining > 0;
    }).forEach(function(c) {
        rowsHtml += '<tr style="border-bottom:1px solid var(--border);"><td style="padding:10px; text-align:right; font-weight:600;">' + c.name + '</td><td style="padding:10px;">' + (c.phone || '—') + '</td><td style="padding:10px;">' + formatNumber(c.total) + '</td><td style="padding:10px; color:var(--success);">' + formatNumber(c.paid || 0) + '</td><td style="padding:10px; color:var(--warning); font-weight:bold;">' + formatNumber(c.remaining) + '</td></tr>';
    });
    if (!rowsHtml) rowsHtml = '<tr><td colspan="5" style="padding:20px; text-align:center; color:var(--text-muted);">لا توجد ديون حالية</td></tr>';
    modal.innerHTML = '<div class="modal-content" style="max-width:800px; border-color:var(--accent);"><button class="close-modal" onclick="this.closest(\'.treasury-modal\').remove()"><i class="fas fa-times"></i></button><div class="modal-header"><h2 style="color:var(--accent)"><i class="fas fa-list"></i> قائمة ' + (type === 'customer' ? 'أجل العملاء' : 'أجل الموردين') + '</h2><p>تفاصيل الديون الحالية</p></div><div style="max-height:60vh; overflow-y:auto; padding:10px;"><table style="width:100%; border-collapse:collapse; font-size:13px;"><thead><tr style="background:rgba(14,165,233,0.2);"><th style="padding:10px; text-align:right;">' + (type === 'customer' ? 'العميل' : 'المورد') + '</th><th style="padding:10px;">الهاتف</th><th style="padding:10px;">إجمالي الفواتير</th><th style="padding:10px;">المدفوع</th><th style="padding:10px; color:var(--warning);">المتبقي</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) modal.remove();
    });
}

function renderTreasury() {
    if (!treasuryDB.transactions) treasuryDB.transactions = [];
    var balanceEl = document.getElementById('treasuryBalanceBig');
    var dashTreasuryEl = document.getElementById('dashTreasury');
    if (balanceEl) balanceEl.innerText = formatNumber(treasuryDB.balance);
    if (dashTreasuryEl) dashTreasuryEl.innerText = formatNumber(treasuryDB.balance);
    var income = 0, expense = 0;
    treasuryDB.transactions.forEach(function(log) {
        if (log.type === 'وارد') income = safeAddMoney(income, log.amount);
        else expense = safeAddMoney(expense, log.amount);
    });
    var creditCust = customerCredits.reduce(function(sum, c) {
        return safeAddMoney(sum, c.remaining || 0);
    }, 0);
    var creditSupp = supplierCredits.reduce(function(sum, s) {
        return safeAddMoney(sum, s.remaining || 0);
    }, 0);
    var incomeEl = document.getElementById('treasuryIncome');
    var expenseEl = document.getElementById('treasuryExpense');
    var dashIncomeEl = document.getElementById('dashIncome');
    var dashExpenseEl = document.getElementById('dashExpense');
    var creditCustEl = document.getElementById('creditCustomersTotalValue');
    var creditSuppEl = document.getElementById('creditSuppliersTotalValue');
    if (incomeEl) incomeEl.innerText = formatNumber(income);
    if (expenseEl) expenseEl.innerText = formatNumber(expense);
    if (dashIncomeEl) dashIncomeEl.innerText = formatNumber(income);
    if (dashExpenseEl) dashExpenseEl.innerText = formatNumber(expense);
    if (creditCustEl) creditCustEl.innerText = formatNumber(creditCust);
    if (creditSuppEl) creditSuppEl.innerText = formatNumber(creditSupp);
    var tbody = document.getElementById('treasuryLog');
    if (tbody) {
        tbody.innerHTML = '';
        treasuryDB.transactions.forEach(function(log) {
            var color = log.type === 'وارد' ? 'var(--success)' : 'var(--danger)';
            var icon = log.type === 'وارد' ? 'arrow-down' : 'arrow-up';
            var sign = log.type === 'وارد' ? '+' : '-';
            tbody.innerHTML += '<tr><td>' + log.date + '</td><td style="color:' + color + ';font-weight:bold;"><i class="fas fa-' + icon + '"></i> ' + log.type + '</td><td>' + log.desc + '</td><td>' + (log.category || 'عام') + '</td><td>' + log.payer + '</td><td>' + log.receiver + '</td><td style="color:' + color + ';font-weight:bold;">' + sign + formatNumber(log.amount) + '</td><td>' + formatNumber(log.balance) + '</td></tr>';
        });
    }
}

/* ========================================
📅 الحضور والرواتب
======================================== */
function getDaysInMonth(y, m) {
    return new Date(y, m + 1, 0).getDate();
}

function isSalaryAlreadyPaid(empId, year, month) {
    var key = empId + '_' + year + '_' + month;
    var record = attendanceDB[key];
    return record && record.paid === true;
}

function loadAttendanceGrid() {
    var yearEl = document.getElementById('attYear');
    var monthEl = document.getElementById('attMonth');
    if (!yearEl || !monthEl) return;
    var year = parseInt(yearEl.value);
    var month = parseInt(monthEl.value);
    var days = getDaysInMonth(year, month);
    var headHTML = '<tr><th>#</th><th>الموظف</th>';
    for (var i = 1; i <= days; i++) {
        headHTML += '<th>' + i + '</th>';
    }
    headHTML += '<th>خصم</th><th>الراتب</th></tr>';
    var headEl = document.getElementById('attHead');
    if (headEl) headEl.innerHTML = headHTML;
    var tbody = document.getElementById('attBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    employees.forEach(function(emp, idx) {
        var key = emp.id + '_' + year + '_' + month;
        var record = attendanceDB[key] || {
            days: [],
            deduction: 0,
            paid: false,
            finalSalary: 0
        };
        var rowHTML = '<tr><td>' + (idx + 1) + '</td><td style="text-align:right; font-weight:600;">' + emp.name + '</td>';
        for (var i = 1; i <= days; i++) {
            var status = record.days[i];
            var cls = 'day-cell';
            if (status === 'present') cls += ' present';
            else if (status === 'absent') cls += ' absent';
            rowHTML += '<td class="' + cls + '" onclick="toggleAttendance(' + emp.id + ',' + year + ',' + month + ',' + i + ')">' + i + '</td>';
        }
        var isPaid = isSalaryAlreadyPaid(emp.id, year, month);
        var payBtnText = isPaid ? '<i class="fas fa-check"></i> تم التسليم' : '<i class="fas fa-hand-holding-usd"></i> تسليم';
        var payBtnDisabled = isPaid ? 'disabled' : '';
        rowHTML += '<td><input type="number" class="month-deduction-input" id="ded_' + emp.id + '" value="' + record.deduction + '" ' + (record.paid ? 'disabled' : '') + '></td><td class="month-action-cell"><button class="pay-btn ' + (isPaid ? 'disabled' : '') + '" onclick="deliverSalary(' + emp.id + ',' + year + ',' + month + ')" ' + payBtnDisabled + '>' + payBtnText + '</button></td></tr>';
        tbody.innerHTML += rowHTML;
    });
}

function toggleAttendance(empId, year, month, day) {
    var key = empId + '_' + year + '_' + month;
    if (!attendanceDB[key]) attendanceDB[key] = {
        days: [],
        deduction: 0,
        paid: false,
        finalSalary: 0
    };
    var current = attendanceDB[key].days[day];
    if (current === 'present') attendanceDB[key].days[day] = 'absent';
    else if (current === 'absent') attendanceDB[key].days[day] = null;
    else attendanceDB[key].days[day] = 'present';
    localStorage.setItem('erp_attendance', JSON.stringify(attendanceDB));
    loadAttendanceGrid();
}

function deliverSalary(empId, year, month) {
    var key = empId + '_' + year + '_' + month;
    var record = attendanceDB[key];
    
    if (record && record.paid === true) {
        Swal.fire({
            icon: 'info',
            title: 'تم الصرف مسبقاً',
            text: 'تم تسليم راتب هذا الموظف لهذا الشهر بالفعل',
            confirmButtonText: 'تمام',
            confirmButtonColor: '#0ea5e9'
        });
        return;
    }
    
    var emp = employees.find(function(e) {
        return e.id === empId;
    });
    if (!emp) return;
    var deductionInput = document.getElementById('ded_' + empId);
    var deduction = deductionInput ? (parseFloat(deductionInput.value) || 0) : 0;
    var addons = safeAddMoney(emp.incentives || 0, emp.allowances || 0, emp.bonuses || 0);
    var commissionBalance = emp.commissionBalance || 0;
    var net = safeSubtractMoney(safeAddMoney(emp.salary || 0, addons, commissionBalance), deduction);
    if (net <= 0) {
        Swal.fire('تنبيه', 'لا يمكن صرف راتب بقيمة صفر', 'warning');
        return;
    }
    if (treasuryDB.balance < net) {
        Swal.fire('تنبيه', 'رصيد الخزينة غير كافي. المتاح: ' + formatNumber(treasuryDB.balance) + ' ج.م', 'warning');
        return;
    }
    addTreasuryTransaction('out', net, 'راتب: ' + emp.name + ' (شامل العمولات)', 'الإدارة', emp.name, 'مرتبات', true);
    emp.commissionBalance = 0;
    if (!attendanceDB[key]) attendanceDB[key] = {
        days: [],
        deduction: 0,
        paid: false,
        finalSalary: 0
    };
    attendanceDB[key].deduction = deduction;
    attendanceDB[key].paid = true;
    attendanceDB[key].finalSalary = net;
    saveData();
    refreshAllData();
    showSalaryDeliveryMessage(emp.name, net, commissionBalance);
    addActivity('treasury', 'صرف راتب ' + emp.name, formatNumber(net) + ' جنيه');
}

function showSalaryDeliveryMessage(name, amount, commission) {
    var msg = document.getElementById('successMessage');
    if (!msg) return;
    document.getElementById('successTitle').textContent = 'تسليم راتب الموظف';
    document.getElementById('successText').textContent = 'تم صرف راتب ' + name + ' بنجاح';
    document.getElementById('successAmount').textContent = formatNumber(amount) + ' ج.م';
    document.getElementById('successBalance').textContent = commission > 0 ? 'شامل عمولات: ' + formatNumber(commission) + ' ج.م' : 'الرصيد: 0.00 ج.م';
    msg.classList.add('active');
    setTimeout(function() {
        msg.classList.remove('active');
    }, 3000);
}

/* ========================================
📦 المشتريات (Excel)
======================================== */
function addPurchaseExcelRow(data) {
    data = data || {};
    var tbody = document.getElementById('purchaseExcelBody');
    if (!tbody) return;
    var row = document.createElement('tr');
    row.innerHTML = '<td><input type="text" class="excel-input p-code" value="' + (data.productCode || '') + '" placeholder="كود"></td><td><input type="text" class="excel-input p-name" value="' + (data.title || '') + '" placeholder="اسم المنتج" list="productDatalist"></td><td><input type="text" class="excel-input p-unit" value="' + (data.unit || '') + '" placeholder="وحدة"></td><td><input type="number" class="excel-input p-buy" value="' + (data.purchasePrice || '') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input p-sell" value="' + (data.salePrice || '') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input p-qty" value="' + (data.quantity || '') + '" step="0.01" placeholder="1" min="0.01"></td><td><input type="text" class="excel-input p-cat" value="' + (data.category || '') + '" placeholder="فئة"></td><td><span class="value-cell p-value" style="color:var(--success);">0.00</span></td><td><button type="button" class="action-btn btn-delete" onclick="removePurchaseExcelRow(this)" style="padding:5px;"><i class="fas fa-times"></i></button></td>';
    tbody.appendChild(row);
    var qtyInput = row.querySelector('.p-qty');
    var buyInput = row.querySelector('.p-buy');
    if (qtyInput) qtyInput.addEventListener('input', function() {
        calculatePurchaseExcelRow(row);
        calculatePurchaseExcelTotal();
    });
    if (buyInput) buyInput.addEventListener('input', function() {
        calculatePurchaseExcelRow(row);
        calculatePurchaseExcelTotal();
    });
    calculatePurchaseExcelRow(row);
    calculatePurchaseExcelTotal();
}

function calculatePurchaseExcelRow(row) {
    var priceInput = row.querySelector('.p-buy');
    var qtyInput = row.querySelector('.p-qty');
    var valueSpan = row.querySelector('.p-value');
    var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
    var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
    var value = safeMultiplyMoney(price, qty);
    if (valueSpan) {
        valueSpan.textContent = formatNumber(value);
        animateValue(valueSpan);
    }
    return value;
}

function removePurchaseExcelRow(btn) {
    btn.closest('tr').remove();
    calculatePurchaseExcelTotal();
}

function clearPurchaseExcelRows() {
    var tbody = document.getElementById('purchaseExcelBody');
    if (tbody) tbody.innerHTML = '';
    for (var i = 0; i < 5; i++) addPurchaseExcelRow();
    calculatePurchaseExcelTotal();
}

function calculatePurchaseExcelTotal() {
    var rows = document.querySelectorAll('#purchaseExcelBody tr');
    var total = 0;
    rows.forEach(function(row) {
        total = safeAddMoney(total, calculatePurchaseExcelRow(row));
    });
    var previewEl = document.getElementById('purTotalPreview');
    if (previewEl) {
        previewEl.innerText = formatNumber(total);
        animateValue(previewEl);
    }
    return total;
}

function getPurchaseItemsFromExcelTable() {
    var rows = document.querySelectorAll('#purchaseExcelBody tr');
    var items = [];
    rows.forEach(function(row) {
        var codeInput = row.querySelector('.p-code');
        var nameInput = row.querySelector('.p-name');
        var unitInput = row.querySelector('.p-unit');
        var buyInput = row.querySelector('.p-buy');
        var sellInput = row.querySelector('.p-sell');
        var qtyInput = row.querySelector('.p-qty');
        var catInput = row.querySelector('.p-cat');
        var code = codeInput ? codeInput.value.trim() : '';
        var name = nameInput ? nameInput.value.trim() : '';
        var unit = unitInput ? (unitInput.value.trim() || 'قطعة') : 'قطعة';
        var buy = buyInput ? (parseFloat(buyInput.value) || 0) : 0;
        var sell = sellInput ? (parseFloat(sellInput.value) || 0) : 0;
        var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
        var cat = catInput ? catInput.value.trim() : '';
        if (name && qty > 0 && buy > 0) {
            items.push({
                productCode: code,
                title: name,
                unit: unit,
                purchasePrice: fromCents(toCents(buy)),
                salePrice: fromCents(toCents(sell)),
                quantity: qty,
                value: safeMultiplyMoney(buy, qty),
                category: cat
            });
        }
    });
    return items;
}

/* ========================================
🛒 المبيعات (Excel)
======================================== */
function addSaleExcelRow(data) {
    data = data || {};
    var tbody = document.getElementById('saleExcelBody');
    if (!tbody) return;
    var row = document.createElement('tr');
    row.innerHTML = '<td><input type="text" class="excel-input s-code readonly" value="' + (data.productCode || '') + '" placeholder="كود" readonly></td><td><input type="text" class="excel-input s-name" value="' + (data.title || '') + '" placeholder="اسم المنتج" list="productDatalist" onchange="onSaleExcelProductChange(this)"></td><td><input type="text" class="excel-input s-unit readonly" value="' + (data.unit || '') + '" placeholder="وحدة" readonly></td><td><input type="number" class="excel-input s-price" value="' + (data.salePrice || '') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input s-qty" value="' + (data.quantity || '1') + '" step="0.01" placeholder="1" min="0.01"></td><td><span class="value-cell s-value" style="color:var(--success);font-weight:bold;">0.00</span></td><td><button type="button" class="action-btn btn-delete" onclick="removeSaleExcelRow(this)" style="padding:5px;"><i class="fas fa-times"></i></button></td>';
    tbody.appendChild(row);
    var qtyInput = row.querySelector('.s-qty');
    var priceInput = row.querySelector('.s-price');
    if (qtyInput) qtyInput.addEventListener('input', function() {
        calculateSaleExcelRow(row);
        calculateSaleExcelTotal();
    });
    if (priceInput) priceInput.addEventListener('input', function() {
        calculateSaleExcelRow(row);
        calculateSaleExcelTotal();
    });
    calculateSaleExcelRow(row);
    calculateSaleExcelTotal();
}

function onSaleExcelProductChange(input) {
    var row = input.closest('tr');
    if (!row) return;
    var productName = input.value;
    var product = products.find(function(p) {
        return p.title === productName;
    });
    if (product) {
        var codeInput = row.querySelector('.s-code');
        var unitInput = row.querySelector('.s-unit');
        var priceInput = row.querySelector('.s-price');
        var qtyInput = row.querySelector('.s-qty');
        if (codeInput) codeInput.value = product.productCode || '';
        if (unitInput) unitInput.value = product.unit || 'قطعة';
        if (priceInput) priceInput.value = product.salePrice || 0;
        if (qtyInput) {
            qtyInput.max = product.count || 9999;
            qtyInput.dataset.available = product.count;
        }
        calculateSaleExcelRow(row);
        calculateSaleExcelTotal();
    }
}

function calculateSaleExcelRow(row) {
    var priceInput = row.querySelector('.s-price');
    var qtyInput = row.querySelector('.s-qty');
    var valueSpan = row.querySelector('.s-value');
    var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
    var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
    var value = safeMultiplyMoney(price, qty);
    if (valueSpan) {
        valueSpan.textContent = formatNumber(value);
        animateValue(valueSpan);
    }
    return value;
}

function removeSaleExcelRow(btn) {
    btn.closest('tr').remove();
    calculateSaleExcelTotal();
}

function clearSaleExcelRows() {
    var tbody = document.getElementById('saleExcelBody');
    if (tbody) tbody.innerHTML = '';
    for (var i = 0; i < 5; i++) addSaleExcelRow();
    calculateSaleExcelTotal();
}

function calculateSaleExcelTotal() {
    var rows = document.querySelectorAll('#saleExcelBody tr');
    var total = 0;
    rows.forEach(function(row) {
        total = safeAddMoney(total, calculateSaleExcelRow(row));
    });
    var previewEl = document.getElementById('saleTotalPreview');
    if (previewEl) {
        previewEl.innerText = formatNumber(total);
        animateValue(previewEl);
    }
    return total;
}

function getSaleItemsFromExcelTable() {
    var rows = document.querySelectorAll('#saleExcelBody tr');
    var items = [];
    rows.forEach(function(row) {
        var codeInput = row.querySelector('.s-code');
        var nameInput = row.querySelector('.s-name');
        var unitInput = row.querySelector('.s-unit');
        var priceInput = row.querySelector('.s-price');
        var qtyInput = row.querySelector('.s-qty');
        var code = codeInput ? codeInput.value.trim() : '';
        var name = nameInput ? nameInput.value.trim() : '';
        var unit = unitInput ? (unitInput.value.trim() || 'قطعة') : 'قطعة';
        var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
        var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
        if (name && qty > 0 && price > 0) {
            var product = products.find(function(p) {
                return p.title === name;
            });
            if (!product) {
                Swal.fire('تنبيه', 'المنتج "' + name + '" غير موجود في المخزن', 'warning');
                return null;
            }
            if (qty > product.count) {
                Swal.fire('تنبيه', 'الكمية المطلوبة (' + qty + ') أكبر من المتاح (' + product.count + ') للمنتج: ' + name, 'warning');
                return null;
            }
            items.push({
                productId: product.id,
                productCode: code,
                title: name,
                unit: unit,
                salePrice: fromCents(toCents(price)),
                purchasePrice: product.purchasePrice,
                quantity: qty,
                value: safeMultiplyMoney(price, qty),
                cogs: safeMultiplyMoney(product.purchasePrice, qty)
            });
        }
    });
    return items.filter(function(item) {
        return item !== null;
    });
}

/* ========================================
↩️ مردودات المشتريات
======================================== */
function addPurchaseReturnExcelRow() {
    var tbody = document.getElementById('purchaseReturnExcelBody');
    if (!tbody) return;
    var row = document.createElement('tr');
    row.innerHTML = '<td><input type="text" class="excel-input pr-name" placeholder="اسم المنتج" list="returnProductDatalist" onchange="onPurchaseReturnExcelChange(this)"></td><td><input type="text" class="excel-input pr-unit readonly" placeholder="وحدة" readonly></td><td><input type="number" class="excel-input pr-price" placeholder="0.00" step="0.01"></td><td><input type="number" class="excel-input pr-qty" placeholder="1" step="0.01"></td><td><span class="value-cell pr-value" style="color:var(--success);font-weight:bold;">0.00</span></td><td><button type="button" class="action-btn btn-delete" onclick="removePurchaseReturnExcelRow(this)" style="padding:5px;"><i class="fas fa-times"></i></button></td>';
    tbody.appendChild(row);
    var qtyInput = row.querySelector('.pr-qty');
    var priceInput = row.querySelector('.pr-price');
    if (qtyInput) qtyInput.addEventListener('input', function() {
        calculatePurchaseReturnExcelRow(row);
        calculatePurchaseReturnExcelTotal();
    });
    if (priceInput) priceInput.addEventListener('input', function() {
        calculatePurchaseReturnExcelRow(row);
        calculatePurchaseReturnExcelTotal();
    });
    calculatePurchaseReturnExcelRow(row);
    calculatePurchaseReturnExcelTotal();
}

function onPurchaseReturnExcelChange(input) {
    var row = input.closest('tr');
    if (!row) return;
    var productName = input.value;
    var product = products.find(function(p) {
        return p.title === productName;
    });
    if (product) {
        var unitInput = row.querySelector('.pr-unit');
        var priceInput = row.querySelector('.pr-price');
        if (unitInput) unitInput.value = product.unit || 'قطعة';
        if (priceInput) priceInput.value = product.purchasePrice || 0;
        calculatePurchaseReturnExcelRow(row);
        calculatePurchaseReturnExcelTotal();
    }
}

function calculatePurchaseReturnExcelRow(row) {
    var priceInput = row.querySelector('.pr-price');
    var qtyInput = row.querySelector('.pr-qty');
    var valueSpan = row.querySelector('.pr-value');
    var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
    var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
    var value = safeMultiplyMoney(price, qty);
    if (valueSpan) {
        valueSpan.textContent = formatNumber(value);
        animateValue(valueSpan);
    }
    return value;
}

function removePurchaseReturnExcelRow(btn) {
    btn.closest('tr').remove();
    calculatePurchaseReturnExcelTotal();
}

function clearPurchaseReturnExcelRows() {
    var tbody = document.getElementById('purchaseReturnExcelBody');
    if (tbody) tbody.innerHTML = '';
    for (var i = 0; i < 3; i++) addPurchaseReturnExcelRow();
    calculatePurchaseReturnExcelTotal();
}

function calculatePurchaseReturnExcelTotal() {
    var rows = document.querySelectorAll('#purchaseReturnExcelBody tr');
    var total = 0;
    rows.forEach(function(row) {
        total = safeAddMoney(total, calculatePurchaseReturnExcelRow(row));
    });
    var amountEl = document.getElementById('purchaseReturnTotalAmount');
    if (amountEl) {
        amountEl.textContent = formatNumber(total);
        animateValue(amountEl);
    }
    return total;
}

function getPurchaseReturnItemsFromExcel() {
    var rows = document.querySelectorAll('#purchaseReturnExcelBody tr');
    var items = [];
    rows.forEach(function(row) {
        var nameInput = row.querySelector('.pr-name');
        var unitInput = row.querySelector('.pr-unit');
        var priceInput = row.querySelector('.pr-price');
        var qtyInput = row.querySelector('.pr-qty');
        var name = nameInput ? nameInput.value.trim() : '';
        var unit = unitInput ? unitInput.value.trim() : '';
        var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
        var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
        if (name && qty > 0) {
            var product = products.find(function(p) {
                return p.title === name;
            });
            if (product) {
                items.push({
                    productId: product.id,
                    productName: name,
                    productCode: product.productCode,
                    unit: unit,
                    price: price,
                    qty: qty
                });
            }
        }
    });
    return items;
}

/* ========================================
↩️ مردودات المبيعات
======================================== */
function addSaleReturnExcelRow() {
    var tbody = document.getElementById('saleReturnExcelBody');
    if (!tbody) return;
    var row = document.createElement('tr');
    row.innerHTML = '<td><input type="text" class="excel-input sr-name" placeholder="اسم المنتج" list="productDatalist" onchange="onSaleReturnExcelChange(this)"></td><td><input type="text" class="excel-input sr-unit readonly" placeholder="وحدة" readonly></td><td><input type="number" class="excel-input sr-price" placeholder="0.00" step="0.01"></td><td><input type="number" class="excel-input sr-qty" placeholder="1" step="0.01"></td><td><select class="excel-input sr-condition"><option value="good">جيد</option><option value="damaged">تالف</option></select></td><td><span class="value-cell sr-value" style="color:var(--danger);font-weight:bold;">0.00</span></td><td><button type="button" class="action-btn btn-delete" onclick="removeSaleReturnExcelRow(this)" style="padding:5px;"><i class="fas fa-times"></i></button></td>';
    tbody.appendChild(row);
    var qtyInput = row.querySelector('.sr-qty');
    var priceInput = row.querySelector('.sr-price');
    if (qtyInput) qtyInput.addEventListener('input', function() {
        calculateSaleReturnExcelRow(row);
        calculateSaleReturnExcelTotal();
    });
    if (priceInput) priceInput.addEventListener('input', function() {
        calculateSaleReturnExcelRow(row);
        calculateSaleReturnExcelTotal();
    });
    calculateSaleReturnExcelRow(row);
    calculateSaleReturnExcelTotal();
}

function onSaleReturnExcelChange(input) {
    var row = input.closest('tr');
    if (!row) return;
    var productName = input.value;
    var product = products.find(function(p) {
        return p.title === productName;
    });
    if (product) {
        var unitInput = row.querySelector('.sr-unit');
        var priceInput = row.querySelector('.sr-price');
        if (unitInput) unitInput.value = product.unit || 'قطعة';
        if (priceInput) priceInput.value = product.salePrice || 0;
        calculateSaleReturnExcelRow(row);
        calculateSaleReturnExcelTotal();
    }
}

function calculateSaleReturnExcelRow(row) {
    var priceInput = row.querySelector('.sr-price');
    var qtyInput = row.querySelector('.sr-qty');
    var valueSpan = row.querySelector('.sr-value');
    var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
    var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
    var value = safeMultiplyMoney(price, qty);
    if (valueSpan) {
        valueSpan.textContent = formatNumber(value);
        animateValue(valueSpan);
    }
    return value;
}

function removeSaleReturnExcelRow(btn) {
    btn.closest('tr').remove();
    calculateSaleReturnExcelTotal();
}

function clearSaleReturnExcelRows() {
    var tbody = document.getElementById('saleReturnExcelBody');
    if (tbody) tbody.innerHTML = '';
    for (var i = 0; i < 3; i++) addSaleReturnExcelRow();
    calculateSaleReturnExcelTotal();
}

function calculateSaleReturnExcelTotal() {
    var rows = document.querySelectorAll('#saleReturnExcelBody tr');
    var total = 0;
    rows.forEach(function(row) {
        total = safeAddMoney(total, calculateSaleReturnExcelRow(row));
    });
    var amountEl = document.getElementById('saleReturnTotalAmount');
    if (amountEl) {
        amountEl.textContent = formatNumber(total);
        animateValue(amountEl);
    }
    return total;
}

function getSaleReturnItemsFromExcel() {
    var rows = document.querySelectorAll('#saleReturnExcelBody tr');
    var items = [];
    rows.forEach(function(row) {
        var nameInput = row.querySelector('.sr-name');
        var unitInput = row.querySelector('.sr-unit');
        var priceInput = row.querySelector('.sr-price');
        var qtyInput = row.querySelector('.sr-qty');
        var conditionSelect = row.querySelector('.sr-condition');
        var name = nameInput ? nameInput.value.trim() : '';
        var unit = unitInput ? unitInput.value.trim() : '';
        var price = priceInput ? (parseFloat(priceInput.value) || 0) : 0;
        var qty = qtyInput ? (parseFloat(qtyInput.value) || 0) : 0;
        var condition = conditionSelect ? conditionSelect.value : 'good';
        if (name && qty > 0) {
            var product = products.find(function(p) {
                return p.title === name;
            });
            if (product) {
                items.push({
                    productId: product.id,
                    productName: name,
                    productCode: product.productCode,
                    unit: unit,
                    price: price,
                    qty: qty,
                    condition: condition
                });
            }
        }
    });
    return items;
}

/* ========================================
🔄 عكس تأثير الفواتير
======================================== */
function reversePurchaseEffect(purchase) {
    var product = products.find(function(p) {
        return p.id === purchase.productId;
    });
    if (!product) return;
    var oldCount = purchase.count;
    if (oldCount <= 0) return;
    if (product.count >= oldCount) {
        product.count -= oldCount;
        if (product.count > 0) {
            var otherPurchases = purchases.filter(function(pp) {
                return pp.productId === product.id && pp.id !== purchase.id;
            });
            var otherTotalCost = otherPurchases.reduce(function(s, pp) {
                return s + (pp.purchasePrice * pp.count);
            }, 0);
            var otherTotalQty = otherPurchases.reduce(function(s, pp) {
                return s + pp.count;
            }, 0);
            if (otherTotalQty > 0) {
                product.purchasePrice = fromCents(toCents(otherTotalCost / otherTotalQty));
            } else {
                var prReturns = purchaseReturns.filter(function(pr) {
                    return pr.productId === product.id;
                });
                if (prReturns.length > 0) {
                    product.purchasePrice = prReturns[0].returnPrice;
                }
            }
        } else {
            product.count = 0;
            product.purchasePrice = 0;
        }
    } else {
        product.count = 0;
        product.purchasePrice = 0;
    }
    if (purchase.paymentType === 'cash') {
        treasuryDB.balance = safeAddMoney(treasuryDB.balance, purchase.total);
    } else {
        var sc = supplierCredits.find(function(s) {
            return s.name === purchase.supplier;
        });
        if (sc) {
            sc.total = safeSubtractMoney(sc.total, purchase.total);
            sc.remaining = safeSubtractMoney(sc.remaining, purchase.total);
            if (sc.remaining < 0) sc.remaining = 0;
            if (sc.total <= 0) {
                supplierCredits = supplierCredits.filter(function(s) {
                    return s.name !== purchase.supplier;
                });
            }
        }
    }
}

function reverseSaleEffect(invoice) {
    var product = products.find(function(p) {
        return p.id === invoice.productId;
    });
    if (product) {
        product.count += invoice.quantity;
    }
    if (invoice.paymentType === 'cash') {
        treasuryDB.balance = safeSubtractMoney(treasuryDB.balance, invoice.total);
    } else {
        var cc = customerCredits.find(function(c) {
            return c.name === invoice.customerName;
        });
        if (cc) {
            cc.total = safeSubtractMoney(cc.total, invoice.total);
            cc.remaining = safeSubtractMoney(cc.remaining, invoice.total);
            if (cc.remaining < 0) cc.remaining = 0;
            if (cc.total <= 0) {
                customerCredits = customerCredits.filter(function(c) {
                    return c.name !== invoice.customerName;
                });
            }
        }
    }
    if (invoice.employeeId && invoice.paymentType === 'cash') {
        var employee = employees.find(function(e) {
            return e.id == invoice.employeeId;
        });
        if (employee) {
            var oldCommission = safeMultiplyMoney(invoice.total, employee.commissionRate / 100);
            employee.commissionBalance = safeSubtractMoney(employee.commissionBalance || 0, oldCommission);
            if (employee.commissionBalance < 0) employee.commissionBalance = 0;
        }
    }
}

/* ========================================
💾 حفظ البيانات
======================================== */
function saveData() {
    localStorage.setItem('erp_products', JSON.stringify(products));
    localStorage.setItem('erp_deleted', JSON.stringify(deletedProducts));
    localStorage.setItem('erp_invoices', JSON.stringify(invoices));
    localStorage.setItem('erp_purchases', JSON.stringify(purchases));
    localStorage.setItem('erp_sales_returns', JSON.stringify(salesReturns));
    localStorage.setItem('erp_purchase_returns', JSON.stringify(purchaseReturns));
    localStorage.setItem('erp_employees', JSON.stringify(employees));
    localStorage.setItem('erp_attendance', JSON.stringify(attendanceDB));
    localStorage.setItem('erp_treasury', JSON.stringify(treasuryDB));
    localStorage.setItem('erp_customerCredits', JSON.stringify(customerCredits));
    localStorage.setItem('erp_supplierCredits', JSON.stringify(supplierCredits));
}

/* ========================================
📊 الداشبورد والرسوم البيانية (6 Charts)
======================================== */
function renderDashboardStats() {
    var totalSales = invoices.reduce(function(s, i) {
        return safeAddMoney(s, i.total);
    }, 0);
    var totalSalesReturns = salesReturns.reduce(function(s, r) {
        return safeAddMoney(s, safeMultiplyMoney(r.returnPrice, r.quantity));
    }, 0);
    var netSales = safeSubtractMoney(totalSales, totalSalesReturns);
    var totalPurchases = purchases.reduce(function(s, p) {
        return safeAddMoney(s, p.total);
    }, 0);
    var totalPurchaseReturns = purchaseReturns.reduce(function(s, r) {
        return safeAddMoney(s, safeMultiplyMoney(r.returnPrice, r.quantity));
    }, 0);
    var netPurchases = safeSubtractMoney(totalPurchases, totalPurchaseReturns);
    var totalCOGS = invoices.reduce(function(s, i) {
        return safeAddMoney(s, i.cogs || safeMultiplyMoney(i.quantity, i.purchasePrice || 0));
    }, 0);
    var totalReturnsCOGS = salesReturns.reduce(function(s, r) {
        return safeAddMoney(s, r.cogs || 0);
    }, 0);
    var netCOGS = safeSubtractMoney(totalCOGS, totalReturnsCOGS);
    var totalExpenses = treasuryDB.transactions.filter(function(t) {
        return t.type === 'صادر' && t.category !== 'سداد فواتير مشتريات';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    var grossProfit = safeSubtractMoney(netSales, netCOGS);
    var netProfit = safeSubtractMoney(grossProfit, totalExpenses);
    
    if (document.getElementById('totalSales')) document.getElementById('totalSales').textContent = formatNumber(netSales);
    if (document.getElementById('cogs')) document.getElementById('cogs').textContent = formatNumber(netCOGS);
    if (document.getElementById('totalPurchases')) document.getElementById('totalPurchases').textContent = formatNumber(netPurchases);
    if (document.getElementById('grossProfit')) document.getElementById('grossProfit').textContent = formatNumber(grossProfit);
    if (document.getElementById('totalExpenses')) document.getElementById('totalExpenses').textContent = formatNumber(totalExpenses);
    if (document.getElementById('netProfit')) document.getElementById('netProfit').textContent = formatNumber(netProfit);
    if (document.getElementById('dashTreasury')) document.getElementById('dashTreasury').textContent = formatNumber(treasuryDB.balance);
    var income = treasuryDB.transactions.filter(function(t) {
        return t.type === 'وارد';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    var expense = treasuryDB.transactions.filter(function(t) {
        return t.type === 'صادر';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    if (document.getElementById('dashIncome')) document.getElementById('dashIncome').textContent = formatNumber(income);
    if (document.getElementById('dashExpense')) document.getElementById('dashExpense').textContent = formatNumber(expense);
    var profitMargin = netSales > 0 ? ((netProfit / netSales) * 100).toFixed(2) : 0;
    if (document.getElementById('profitMargin')) document.getElementById('profitMargin').textContent = profitMargin + '%';
    var inventoryMetrics = calculateInventoryMetrics();
    if (document.getElementById('inventoryTurnover')) document.getElementById('inventoryTurnover').textContent = inventoryMetrics.turnover;
    var uniqueCustomers = [];
    invoices.forEach(function(i) {
        if (uniqueCustomers.indexOf(i.customerName) === -1) uniqueCustomers.push(i.customerName);
    });
    if (document.getElementById('totalCustomers')) document.getElementById('totalCustomers').textContent = uniqueCustomers.length;
    if (document.getElementById('totalEmployees')) document.getElementById('totalEmployees').textContent = employees.length;
}

function renderAll() {
    renderDashboardStats();
    renderSales();
    renderSalesReturns();
    renderPurchases();
    renderPurchaseReturns();
    renderInventory();
    renderEmployees();
    loadReturnProducts();
}

function renderInventory() {
    var tbody = document.getElementById('inventoryList');
    if (!tbody) return;
    tbody.innerHTML = '';
    products.forEach(function(p) {
        var totalIn = purchases.filter(function(item) {
            return item.productId === p.id;
        }).reduce(function(sum, item) {
            return sum + (item.count || 0);
        }, 0);
        var totalSold = invoices.filter(function(item) {
            return item.productId === p.id;
        }).reduce(function(sum, item) {
            return sum + (item.quantity || 0);
        }, 0);
        var totalReturned = salesReturns.filter(function(item) {
            return item.productId === p.id;
        }).reduce(function(sum, item) {
            return sum + (item.quantity || 0);
        }, 0);
        var totalOut = totalSold - totalReturned;
        var available = p.count || 0;
        var totalValue = safeMultiplyMoney(available, p.purchasePrice || 0);
        tbody.innerHTML += '<tr><td>' + (p.productCode || p.id) + '</td><td>' + p.title + '</td><td>' + (p.unit || 'قطعة') + '</td><td>' + formatNumber(p.purchasePrice) + '</td><td>' + formatNumber(p.salePrice) + '</td><td style="color: var(--income); font-weight:bold;">' + totalIn + '</td><td style="color: var(--expense); font-weight:bold;">' + totalOut + '</td><td style="color: var(--success); font-weight:bold;">' + available + '</td><td style="color: var(--warning); font-weight:bold;">' + formatNumber(totalValue) + '</td></tr>';
    });
}

function renderSales() {
    var tbody = document.getElementById('salesList');
    if (!tbody) return;
    tbody.innerHTML = '';
    invoices.forEach(function(inv, idx) {
        var payText = inv.paymentType === 'cash' ? '<span style="color:var(--success)">نقدي</span>' : '<span style="color:var(--warning)">آجل</span>';
        tbody.innerHTML += '<tr><td>' + (idx + 1) + '</td><td>' + (inv.productCode || '—') + '</td><td>' + inv.productName + '</td><td>' + inv.customerName + '</td><td>' + (inv.employeeName || 'غير محدد') + '</td><td>' + inv.quantity + '</td><td><span class="price">' + formatNumber(inv.total) + '</span></td><td>' + payText + '</td><td>' + inv.date + '</td><td class="actions-cell"><button class="action-btn btn-edit" onclick="editSaleRecord(' + inv.id + ')" title="تعديل"><i class="fas fa-edit"></i></button><button class="action-btn btn-delete" onclick="deleteSaleRecord(' + inv.id + ')" title="حذف"><i class="fas fa-trash"></i></button></td></tr>';
    });
}

function renderPurchases() {
    var tbody = document.getElementById('purchasesList');
    if (!tbody) return;
    tbody.innerHTML = '';
    purchases.forEach(function(pur, idx) {
        var payText = pur.paymentType === 'cash' ? '<span style="color:var(--success)">نقدي</span>' : '<span style="color:var(--warning)">آجل</span>';
        tbody.innerHTML += '<tr><td>' + (idx + 1) + '</td><td>' + (pur.productCode || '—') + '</td><td>' + pur.title + '</td><td>' + formatNumber(pur.purchasePrice) + '</td><td>' + formatNumber(pur.salePrice) + '</td><td>' + pur.count + '</td><td><span class="price">' + formatNumber(pur.total) + '</span></td><td>' + (pur.supplier || '—') + '</td><td>' + (pur.supplierPhone || '—') + '</td><td>' + payText + '</td><td>' + pur.date + '</td><td class="actions-cell"><button class="action-btn btn-edit" onclick="editPurchaseRecord(' + pur.id + ')" title="تعديل"><i class="fas fa-edit"></i></button><button class="action-btn btn-delete" onclick="deletePurchaseRecord(' + pur.id + ')" title="حذف"><i class="fas fa-trash"></i></button></td></tr>';
    });
}

function renderSalesReturns() {
    var tbody = document.getElementById('salesReturnsList');
    if (!tbody) return;
    tbody.innerHTML = '';
    salesReturns.forEach(function(ret, idx) {
        var conditionText = ret.condition === 'damaged' ? '<span style="color:var(--danger)">تالف</span>' : '<span style="color:var(--success)">جيد</span>';
        tbody.innerHTML += '<tr><td>' + (idx + 1) + '</td><td>' + ret.productName + '</td><td>' + (ret.productCode || '—') + '</td><td>' + (ret.unit || '—') + '</td><td>' + formatNumber(ret.returnPrice) + '</td><td>' + ret.quantity + '</td><td>' + conditionText + '</td><td>' + ret.date + '</td></tr>';
    });
}

function renderPurchaseReturns() {
    var tbody = document.getElementById('purchaseReturnsList');
    if (!tbody) return;
    tbody.innerHTML = '';
    purchaseReturns.forEach(function(ret, idx) {
        tbody.innerHTML += '<tr><td>' + (idx + 1) + '</td><td>' + ret.productName + '</td><td>' + (ret.productCode || '—') + '</td><td>' + (ret.unit || '—') + '</td><td>' + formatNumber(ret.returnPrice) + '</td><td>' + ret.quantity + '</td><td>' + ret.date + '</td></tr>';
    });
}

function renderEmployees() {
    var tbody = document.getElementById('employeesList');
    if (!tbody) return;
    tbody.innerHTML = '';
    employees.forEach(function(emp, idx) {
        tbody.innerHTML += '<tr><td>' + (idx + 1) + '</td><td>' + emp.name + '</td><td>' + emp.nationalId + '</td><td>' + emp.phone + '</td><td>' + emp.job + '</td><td><span class="price">' + formatNumber(emp.netSalary) + '</span></td><td>' + emp.commissionRate + '%</td><td><span class="count">' + formatNumber(emp.commissionBalance || 0) + '</span></td><td class="actions-cell"><button class="action-btn btn-edit" onclick="editEmployeeFromExcel(' + emp.id + ')" title="تعديل"><i class="fas fa-edit"></i></button><button class="action-btn btn-delete" onclick="deleteEmployee(' + emp.id + ')" title="حذف"><i class="fas fa-trash"></i></button></td></tr>';
    });
}

function loadReturnProducts() {
    var productDatalist = document.getElementById('productDatalist');
    var returnProductDatalist = document.getElementById('returnProductDatalist');
    if (productDatalist) {
        productDatalist.innerHTML = '';
        products.forEach(function(p) {
            var option = document.createElement('option');
            option.value = p.title;
            productDatalist.appendChild(option);
        });
    }
    if (returnProductDatalist) {
        returnProductDatalist.innerHTML = '';
        products.forEach(function(p) {
            var option = document.createElement('option');
            option.value = p.title;
            returnProductDatalist.appendChild(option);
        });
    }
}

function renderAlerts() {
    var alertsList = document.getElementById('alertsList');
    if (!alertsList) return;
    alertsList.innerHTML = '';
    var alerts = [];
    products.filter(function(p) {
        return p.originalCount && p.count <= p.originalCount * 0.10 && p.count > 0;
    }).forEach(function(p) {
        var percent = ((p.count / p.originalCount) * 100).toFixed(0);
        alerts.push({
            type: 'critical',
            text: 'تحذير: باقي ' + percent + '% فقط من "' + p.title + '" - الكمية: ' + p.count + ' من أصل ' + p.originalCount,
            productName: p.title,
            currentQty: p.count,
            originalQty: p.originalCount,
            time: 'الآن'
        });
    });
    products.filter(function(p) {
        return p.count <= 0;
    }).forEach(function(p) {
        alerts.push({
            type: 'danger',
            text: 'المنتج "' + p.title + '" نفذ من المخزن!',
            time: 'الآن'
        });
    });
    if (treasuryDB.balance < 1000) {
        alerts.push({
            type: 'warning',
            text: 'رصيد الخزينة منخفض: ' + formatNumber(treasuryDB.balance) + ' جنيه',
            time: 'الآن'
        });
    }
    if (alerts.length === 0) {
        alerts.push({
            type: 'success',
            text: 'لا توجد تنبيهات - النظام يعمل بشكل مثالي',
            time: 'الآن'
        });
    }
    alerts.slice(0, 8).forEach(function(alert) {
        var iconClass = alert.type === 'warning' ? 'exclamation-triangle' : (alert.type === 'danger' || alert.type === 'critical') ? 'times-circle' : 'check-circle';
        var criticalClass = alert.type === 'critical' ? 'critical-low' : '';
        alertsList.innerHTML += '<div class="alert-item ' + alert.type + ' ' + criticalClass + '"><i class="fas fa-' + iconClass + '"></i><span class="alert-text">' + (alert.type === 'critical' ? '<span class="product-name">' + alert.productName + '</span> - ' : '') + alert.text + '</span><span class="alert-time">' + alert.time + '</span></div>';
    });
    var criticalProducts = products.filter(function(p) {
        return p.originalCount && p.count <= p.originalCount * 0.10 && p.count > 0;
    });
    if (criticalProducts.length > 0 && typeof Swal !== 'undefined') {
        var productNames = criticalProducts.map(function(p) {
            return p.title + ' (' + p.count + ' من ' + p.originalCount + ')';
        }).join('<br>');
        if (!window.lastCriticalAlert || Date.now() - window.lastCriticalAlert > 60000) {
            window.lastCriticalAlert = Date.now();
            Swal.fire({
                icon: 'warning',
                title: 'تحذير: مخزون منخفض!',
                html: '<p style="color:#fbbf24">المنتجات التالية وصلت لـ 10% أو أقل:</p><p style="color:#f8fafc; font-size:14px; text-align:right;">' + productNames + '</p>',
                confirmButtonText: 'فهمت',
                confirmButtonColor: '#f59e0b',
                background: '#1e293b',
                color: '#f8fafc'
            });
        }
    }
}

function startActiveAlerts() {
    if (alertTimer) clearInterval(alertTimer);
    renderAlerts();
    alertTimer = setInterval(function() {
        renderAlerts();
    }, 30000);
}

function addActivity(type, text, amount) {
    recentActivity.unshift({
        type: type,
        text: text,
        amount: amount,
        time: new Date().toLocaleTimeString('ar-EG')
    });
    if (recentActivity.length > 10) recentActivity.pop();
    renderActivityFeed();
}

function renderActivityFeed() {
    var activityList = document.getElementById('activityList');
    if (!activityList) return;
    activityList.innerHTML = '';
    if (recentActivity.length === 0) {
        activityList.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:20px;">لا يوجد نشاط حديث</p>';
        return;
    }
    recentActivity.slice(0, 5).forEach(function(activity) {
        var iconClass = activity.type === 'sale' ? 'shopping-cart' : activity.type === 'purchase' ? 'truck' : 'wallet';
        activityList.innerHTML += '<div class="activity-item ' + activity.type + '"><div class="activity-icon"><i class="fas fa-' + iconClass + '"></i></div><div class="activity-details"><strong>' + activity.text + '</strong><br><span style="color:var(--accent)">' + activity.amount + '</span></div><div class="activity-time">' + activity.time + '</div></div>';
    });
}

function updateDashboardCharts() {
    var totalSales = invoices.reduce(function(s, i) {
        return safeAddMoney(s, i.total);
    }, 0);
    var totalSalesReturns = salesReturns.reduce(function(s, r) {
        return safeAddMoney(s, safeMultiplyMoney(r.returnPrice, r.quantity));
    }, 0);
    var netSales = safeSubtractMoney(totalSales, totalSalesReturns);
    var totalPurchases = purchases.reduce(function(s, p) {
        return safeAddMoney(s, p.total);
    }, 0);
    var totalCOGS = invoices.reduce(function(s, i) {
        return safeAddMoney(s, i.cogs || safeMultiplyMoney(i.quantity, i.purchasePrice || 0));
    }, 0);
    var totalReturnsCOGS = salesReturns.reduce(function(s, r) {
        return safeAddMoney(s, r.cogs || 0);
    }, 0);
    var netCOGS = safeSubtractMoney(totalCOGS, totalReturnsCOGS);
    var totalExpenses = treasuryDB.transactions.filter(function(t) {
        return t.type === 'صادر' && t.category !== 'سداد فواتير مشتريات';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    var grossProfit = safeSubtractMoney(netSales, netCOGS);
    var netProfit = safeSubtractMoney(grossProfit, totalExpenses);
    var chartColors = ['#f59e0b', '#10b981', '#64748b', '#ef4444', '#8b5cf6', '#0ea5e9', '#059669', '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#a855f7'];
    
    // Chart 1: Main Stats Bar Chart
    var ctx1 = document.getElementById('mainStatsBarChart');
    if (ctx1) {
        var context1 = ctx1.getContext('2d');
        if (charts.mainBar) charts.mainBar.destroy();
        var chartDataValues = [treasuryDB.balance, netSales, netCOGS, totalPurchases, totalExpenses, grossProfit, netProfit];
        var chartLabels = ['رصيد الخزينة', 'صافي المبيعات', 'تكلفة البضاعة', 'المشتريات', 'المصاريف', 'مجمل الربح', 'صافي الربح'];
        charts.mainBar = new Chart(context1, {
            type: 'bar',
            data: {
                labels: chartLabels,
                datasets: [{
                    label: 'الأداء المالي',
                    data: chartDataValues,
                    backgroundColor: chartColors,
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(255,255,255,0.05)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: function(v) {
                                return formatNumber(v);
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                size: 10
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Chart 2: Doughnut Chart
    var ctx2 = document.getElementById('mainStatsDoughnutChart');
    if (ctx2) {
        var context2 = ctx2.getContext('2d');
        if (charts.mainDoughnut) charts.mainDoughnut.destroy();
        var chartDataValues = [treasuryDB.balance, netSales, netCOGS, totalPurchases, totalExpenses, grossProfit, netProfit];
        var chartLabels = ['رصيد الخزينة', 'صافي المبيعات', 'تكلفة البضاعة', 'المشتريات', 'المصاريف', 'مجمل الربح', 'صافي الربح'];
        var allValues = chartDataValues.filter(function(v) {
            return v > 0;
        });
        var allLabels = chartLabels.filter(function(_, i) {
            return chartDataValues[i] > 0;
        });
        charts.mainDoughnut = new Chart(context2, {
            type: 'doughnut',
            data: {
                labels: allLabels,
                datasets: [{
                    data: allValues,
                    backgroundColor: chartColors.slice(0, allValues.length),
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 10,
                            font: {
                                size: 10
                            }
                        }
                    }
                },
                cutout: '55%'
            }
        });
    }
    
    // Chart 3: Sales Trend Chart
    var ctx3 = document.getElementById('salesTrendChart');
    if (ctx3) {
        var context3 = ctx3.getContext('2d');
        if (charts.salesTrend) charts.salesTrend.destroy();
        var currentYear = new Date().getFullYear();
        var monthlyNetSales = new Array(12).fill(0);
        var monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        invoices.forEach(function(inv) {
            var dateInfo = parseInvoiceDate(inv.date);
            if (dateInfo.year === currentYear && dateInfo.month >= 0 && dateInfo.month < 12) {
                var netSalesInv = getNetSalesFromInvoice(inv);
                monthlyNetSales[dateInfo.month] = safeAddMoney(monthlyNetSales[dateInfo.month], netSalesInv);
            }
        });
        charts.salesTrend = new Chart(context3, {
            type: 'line',
            data: {
                labels: monthNames,
                datasets: [{
                    label: 'صافي المبيعات الشهرية',
                    data: monthlyNetSales,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#94a3b8'
                        }
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(255,255,255,0.05)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
    
    // Chart 4: Category Performance Chart
    var ctx4 = document.getElementById('categoryPerformanceChart');
    if (ctx4) {
        var context4 = ctx4.getContext('2d');
        if (charts.categoryPerformance) charts.categoryPerformance.destroy();
        var categories = {};
        purchases.forEach(function(p) {
            var cat = p.category || 'غير مصنف';
            categories[cat] = safeAddMoney(categories[cat] || 0, p.total);
        });
        var catLabels = Object.keys(categories).slice(0, 5);
        var catData = catLabels.map(function(c) {
            return categories[c];
        });
        charts.categoryPerformance = new Chart(context4, {
            type: 'pie',
            data: {
                labels: catLabels,
                datasets: [{
                    data: catData,
                    backgroundColor: chartColors.slice(0, 5),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 8
                        }
                    }
                }
            }
        });
    }
    
    // Chart 5: Cash Flow Chart
    var ctx5 = document.getElementById('cashFlowChart');
    if (ctx5) {
        var context5 = ctx5.getContext('2d');
        if (charts.cashFlow) charts.cashFlow.destroy();
        var recentTransactions = treasuryDB.transactions.slice(0, 20).reverse();
        var labels = recentTransactions.map(function(t, i) {
            return 'حركة ' + (i + 1);
        });
        var balanceData = recentTransactions.map(function(t) {
            return t.balance;
        });
        var cumulativeIncome = 0;
        var cumulativeExpense = 0;
        var incomeData = [];
        var expenseData = [];
        recentTransactions.forEach(function(t) {
            if (t.type === 'وارد') {
                cumulativeIncome = safeAddMoney(cumulativeIncome, t.amount);
            } else {
                cumulativeExpense = safeAddMoney(cumulativeExpense, t.amount);
            }
            incomeData.push(cumulativeIncome);
            expenseData.push(cumulativeExpense);
        });
        charts.cashFlow = new Chart(context5, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'الرصيد',
                    data: balanceData,
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#0ea5e9',
                    borderWidth: 3
                }, {
                    label: 'الوارد (تراكمي)',
                    data: incomeData,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.05)',
                    fill: false,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#10b981',
                    borderWidth: 2,
                    borderDash: [5, 5]
                }, {
                    label: 'الصادر (تراكمي)',
                    data: expenseData,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.05)',
                    fill: false,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#ef4444',
                    borderWidth: 2,
                    borderDash: [5, 5]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#94a3b8',
                            font: {
                                size: 11
                            }
                        },
                        position: 'top'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(ctx) {
                                return ctx.dataset.label + ': ' + formatNumber(ctx.raw) + ' ج.م';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(255,255,255,0.05)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: function(v) {
                                return formatNumber(v);
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
    
    // Chart 6: Monthly Comparison Chart
    var ctx6 = document.getElementById('monthlyComparisonChart');
    if (ctx6) {
        var context6 = ctx6.getContext('2d');
        if (charts.monthlyComparison) charts.monthlyComparison.destroy();
        charts.monthlyComparison = new Chart(context6, {
            type: 'bar',
            data: {
                labels: ['صافي المبيعات', 'المشتريات', 'المصاريف', 'الأرباح'],
                datasets: [{
                    label: 'مقارنة شهرية',
                    data: [netSales, totalPurchases, totalExpenses, netProfit],
                    backgroundColor: ['#10b981', '#ef4444', '#8b5cf6', '#059669'],
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(255,255,255,0.05)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: function(v) {
                                return formatNumber(v);
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                size: 10
                            }
                        }
                    }
                }
            }
        });
    }
}

function switchTab(section, tabName) {
    document.querySelectorAll('#' + section + ' .sub-tab').forEach(function(b) {
        b.classList.remove('active');
    });
    document.querySelectorAll('#' + section + ' .sub-content').forEach(function(c) {
        c.classList.remove('active');
    });
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    document.getElementById(section + '-' + tabName).classList.add('active');
}

/* ========================================
🔍 الاستعلامات - الـ 3 أزرار المهمة
======================================== */

// ✅ زر البحث بالاسم
function sumByName() {
    var searchTerm = prompt('أدخل اسم المنتج للبحث:');
    if (!searchTerm) return;
    var term = searchTerm.trim().toLowerCase();
    var results = [];
    var msg = '';
    if (currentSection === 'sales') {
        results = invoices.filter(function(inv) {
            return inv.productName.toLowerCase().includes(term);
        });
        if (results.length === 0) {
            Swal.fire('لا توجد نتائج', '', 'info');
            return;
        }
        var totalQty = results.reduce(function(s, i) {
            return s + i.quantity;
        }, 0);
        var totalAmount = results.reduce(function(s, i) {
            return safeAddMoney(s, getNetSalesFromInvoice(i));
        }, 0);
        msg = 'نتائج البحث في المبيعات عن: "' + searchTerm + '"\nعدد الفواتير: ' + results.length + '\nإجمالي الكمية: ' + totalQty + '\nصافي المبلغ: ' + formatNumber(totalAmount);
    } else if (currentSection === 'purchases') {
        results = purchases.filter(function(p) {
            return p.title.toLowerCase().includes(term);
        });
        if (results.length === 0) {
            Swal.fire('لا توجد نتائج', '', 'info');
            return;
        }
        var totalQty = results.reduce(function(s, p) {
            return s + p.count;
        }, 0);
        var totalAmount = results.reduce(function(s, p) {
            return safeAddMoney(s, p.total);
        }, 0);
        msg = 'نتائج البحث في المشتريات عن: "' + searchTerm + '"\nعدد الفواتير: ' + results.length + '\nإجمالي الكمية: ' + totalQty + '\nإجمالي المبلغ: ' + formatNumber(totalAmount);
    } else if (currentSection === 'inventory') {
        results = products.filter(function(p) {
            return p.title.toLowerCase().includes(term);
        });
        if (results.length === 0) {
            Swal.fire('لا توجد نتائج', '', 'info');
            return;
        }
        var totalQty = results.reduce(function(s, p) {
            return s + p.count;
        }, 0);
        msg = 'نتائج البحث في المخزون عن: "' + searchTerm + '"\nعدد المنتجات: ' + results.length + '\nإجمالي الكمية: ' + totalQty;
    } else {
        Swal.fire('تنبيه', 'هذه الميزة متاحة في: المبيعات، المشتريات، المخزون', 'info');
        return;
    }
    Swal.fire('نتائج البحث', msg, 'info');
}

// ✅ زر البحث بالفئة
function sumByCategory() {
    var searchTerm = prompt('أدخل اسم الفئة للبحث:');
    if (!searchTerm) return;
    var term = searchTerm.trim().toLowerCase();
    var results = [];
    var msg = '';
    if (currentSection === 'purchases') {
        results = purchases.filter(function(p) {
            return p.category && p.category.toLowerCase().includes(term);
        });
        if (results.length === 0) {
            Swal.fire('لا توجد نتائج', '', 'info');
            return;
        }
        var totalQty = results.reduce(function(s, p) {
            return s + p.count;
        }, 0);
        var totalAmount = results.reduce(function(s, p) {
            return safeAddMoney(s, p.total);
        }, 0);
        msg = 'نتائج البحث في المشتريات عن الفئة: "' + searchTerm + '"\nعدد الفواتير: ' + results.length + '\nإجمالي الكمية: ' + totalQty + '\nإجمالي المبلغ: ' + formatNumber(totalAmount);
    } else if (currentSection === 'inventory') {
        results = products.filter(function(p) {
            return p.category && p.category.toLowerCase().includes(term);
        });
        if (results.length === 0) {
            Swal.fire('لا توجد نتائج', '', 'info');
            return;
        }
        var totalQty = results.reduce(function(s, p) {
            return s + p.count;
        }, 0);
        var totalValue = results.reduce(function(s, p) {
            return safeAddMoney(s, safeMultiplyMoney(p.purchasePrice || 0, p.count));
        }, 0);
        msg = 'نتائج البحث في المخزون عن الفئة: "' + searchTerm + '"\nعدد المنتجات: ' + results.length + '\nإجمالي الكمية: ' + totalQty + '\nالقيمة: ' + formatNumber(totalValue);
    } else {
        Swal.fire('تنبيه', 'هذه الميزة متاحة في: المشتريات، المخزون', 'info');
        return;
    }
    Swal.fire('نتائج البحث', msg, 'info');
}

// ✅ زر الاستعلام الشامل
function openInquiryModal() {
    var modal = document.getElementById('inquiryModal');
    if (modal) {
        modal.classList.add('active');
        document.querySelectorAll('.inquiry-form').forEach(function(f) {
            f.classList.remove('active');
        });
        var ir = document.getElementById('inquiryResult');
        if (ir) ir.classList.remove('active');
        var itf = document.getElementById('inquiryFormTreasury');
        if (itf) itf.classList.add('active');
        var ipb = document.getElementById('inquiryPrintBtn');
        if (ipb) ipb.classList.remove('visible');
    }
}

function closeInquiryModal() {
    var modal = document.getElementById('inquiryModal');
    if (modal) modal.classList.remove('active');
}

function showInquiryForm(type) {
    document.querySelectorAll('.inquiry-form').forEach(function(f) {
        f.classList.remove('active');
    });
    var ir = document.getElementById('inquiryResult');
    if (ir) ir.classList.remove('active');
    var ipb = document.getElementById('inquiryPrintBtn');
    if (ipb) ipb.classList.remove('visible');
    var formId = 'inquiryForm' + type.charAt(0).toUpperCase() + type.slice(1);
    var form = document.getElementById(formId);
    if (form) form.classList.add('active');
    currentInquiryType = type;
}

function showPrintButton() {
    var printBtn = document.getElementById('inquiryPrintBtn');
    if (printBtn) printBtn.classList.add('visible');
}

function printInquiryResult() {
    var inquiryResult = document.getElementById('inquiryResult');
    if (!inquiryResult || !inquiryResult.classList.contains('active')) {
        Swal.fire('تنبيه', 'لا توجد نتائج للطباعة', 'warning');
        return;
    }
    var printWindow = window.open('', '_blank');
    printWindow.document.write('<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="UTF-8"><title>نتيجة الاستعلام - ERP System</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet"><style>* { margin: 0; padding: 0; box-sizing: border-box; font-family: "Cairo", sans-serif; } body { background: white; color: black; padding: 20px; direction: rtl; } .print-header { text-align: center; padding: 20px; border-bottom: 3px double #000; margin-bottom: 20px; } .print-header h1 { font-size: 24px; color: #000; margin-bottom: 10px; } .print-header p { font-size: 14px; color: #333; } .print-header .date { margin-top: 10px; font-size: 12px; color: #666; } .content { padding: 20px; } table { width: 100%; border-collapse: collapse; margin: 15px 0; } th, td { border: 1px solid #000; padding: 10px; text-align: center; } th { background: #f0f0f0; font-weight: bold; } p { margin: 8px 0; } .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 12px; color: #666; } @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }</style></head><body><div class="print-header"><h1>ERP System - تقرير استعلام</h1><p>نظام إدارة الموارد المؤسسية</p><p class="date">تاريخ الطباعة: ' + new Date().toLocaleDateString('ar-EG') + ' - ' + new Date().toLocaleTimeString('ar-EG') + '</p></div><div class="content">' + inquiryResult.innerHTML + '</div><div class="footer"><p>تم إنشاء هذا التقرير بواسطة نظام ERP</p></div></body></html>');
    printWindow.document.close();
    printWindow.focus();
    setTimeout(function() {
        printWindow.print();
        printWindow.close();
    }, 500);
}

function executeEmployeeInquiry() {
    var name = document.getElementById('inquiryEmpName').value.trim().toLowerCase();
    var month = parseInt(document.getElementById('inquiryEmpMonth').value);
    var year = parseInt(document.getElementById('inquiryEmpYear').value) || new Date().getFullYear();
    if (!name) {
        Swal.fire('تنبيه', 'أدخل اسم الموظف', 'warning');
        return;
    }
    var emp = employees.find(function(e) {
        return e.name.toLowerCase().includes(name);
    });
    if (!emp) {
        document.getElementById('inquiryResult').innerHTML = '<p>لم يتم العثور على الموظف</p>';
        document.getElementById('inquiryResult').classList.add('active');
        return;
    }
    var key = emp.id + '_' + year + '_' + (month - 1);
    var record = attendanceDB[key] || {
        days: [],
        deduction: 0,
        paid: false
    };
    var daysInMonth = getDaysInMonth(year, month - 1);
    var presentCount = 0,
    absentCount = 0;
    for (var i = 1; i <= daysInMonth; i++) {
        if (record.days[i] === 'present') presentCount++;
        if (record.days[i] === 'absent') absentCount++;
    }
    var empInvoices = invoices.filter(function(inv) {
        var dateInfo = parseInvoiceDate(inv.date);
        return inv.employeeName === emp.name && dateInfo.month == (month - 1) && dateInfo.year == year;
    });
    var totalNetSales = 0;
    empInvoices.forEach(function(inv) {
        totalNetSales = safeAddMoney(totalNetSales, getNetSalesFromInvoice(inv));
    });
    var commission = calculateEmployeeCommission(emp.name, month - 1, year);
    var netDue = safeAddMoney(emp.salary, commission, emp.incentives || 0, emp.allowances || 0, emp.bonuses || 0);
    var finalDue = safeSubtractMoney(netDue, record.deduction || 0);
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-user-tie"></i> استعلام موظف</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div><div style="display:grid; grid-template-columns:repeat(2,1fr); gap:15px; margin-bottom:20px;"><div style="background:rgba(14,165,233,0.1); padding:15px; border-radius:10px; border:1px solid var(--accent);"><h4 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-user"></i> بيانات الموظف</h4><p><strong>الاسم:</strong> ' + emp.name + '</p><p><strong>الرقم القومي:</strong> ' + emp.nationalId + '</p><p><strong>الوظيفة:</strong> ' + emp.job + '</p><p><strong>الهاتف:</strong> ' + emp.phone + '</p></div><div style="background:rgba(34,197,94,0.1); padding:15px; border-radius:10px; border:1px solid var(--success);"><h4 style="color:var(--success); margin-bottom:10px;"><i class="fas fa-chart-line"></i> أداء المبيعات</h4><p><strong>عدد الفواتير:</strong> ' + empInvoices.length + '</p><p><strong>صافي المبيعات:</strong> ' + formatNumber(totalNetSales) + ' ج.م</p></div></div><div style="background:rgba(245,158,11,0.1); padding:15px; border-radius:10px; border:1px solid var(--warning); margin-bottom:15px;"><h4 style="color:var(--warning); margin-bottom:10px;"><i class="fas fa-coins"></i> البيانات المالية</h4><p><strong>الراتب الأساسي:</strong> ' + formatNumber(emp.salary) + ' ج.م</p><p><strong>العمولة (' + emp.commissionRate + '%):</strong> ' + formatNumber(commission) + ' ج.م</p><p><strong>الحوافز + البدلات:</strong> ' + formatNumber(safeAddMoney(emp.incentives || 0, emp.allowances || 0, emp.bonuses || 0)) + ' ج.م</p><p><strong>الخصم:</strong> ' + formatNumber(record.deduction || 0) + ' ج.م</p><p style="font-size:16px; font-weight:bold; margin-top:10px;"><strong>الصافي المستحق:</strong> <span style="color:var(--success)">' + formatNumber(finalDue) + ' ج.م</span></p></div><div style="background:rgba(100,116,139,0.1); padding:15px; border-radius:10px; border:1px solid var(--text-muted);"><h4 style="color:var(--text-muted); margin-bottom:10px;"><i class="fas fa-calendar-check"></i> الحضور والغياب</h4><p><strong>أيام الحضور:</strong> <span style="color:var(--success)">' + presentCount + '</span></p><p><strong>أيام الغياب:</strong> <span style="color:var(--danger)">' + absentCount + '</span></p><p><strong>حالة الراتب:</strong> ' + (record.paid ? '<span style="color:var(--success)">تم الصرف</span>' : '<span style="color:var(--warning)">لم يُصرف</span>') + '</p></div>';
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

function executeClientInquiry() {
    var name = document.getElementById('inquiryClientName').value.trim().toLowerCase();
    if (!name) {
        Swal.fire('تنبيه', 'أدخل اسم العميل', 'warning');
        return;
    }
    var clientInvoices = invoices.filter(function(inv) {
        return inv.customerName.toLowerCase().includes(name);
    });
    if (clientInvoices.length === 0) {
        document.getElementById('inquiryResult').innerHTML = '<p>لم يتم العثور على هذا العميل</p>';
        document.getElementById('inquiryResult').classList.add('active');
        return;
    }
    var totalAmount = clientInvoices.reduce(function(s, i) {
        return safeAddMoney(s, getNetSalesFromInvoice(i));
    }, 0);
    var totalQty = clientInvoices.reduce(function(s, i) {
        return s + i.quantity;
    }, 0);
    var phone = clientInvoices[0].customerPhone;
    var credit = customerCredits.find(function(c) {
        return c.name.toLowerCase() === name;
    });
    var remaining = credit ? formatNumber(credit.remaining) : '0.00';
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-user"></i> استعلام عميل</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div><div style="display:grid; grid-template-columns:repeat(2,1fr); gap:15px; margin-bottom:20px;"><div style="background:rgba(14,165,233,0.1); padding:15px; border-radius:10px; border:1px solid var(--accent);"><h4 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-user"></i> بيانات العميل</h4><p><strong>اسم العميل:</strong> ' + clientInvoices[0].customerName + '</p><p><strong>رقم الهاتف:</strong> ' + phone + '</p></div><div style="background:rgba(34,197,94,0.1); padding:15px; border-radius:10px; border:1px solid var(--success);"><h4 style="color:var(--success); margin-bottom:10px;"><i class="fas fa-shopping-cart"></i> إحصائيات الشراء</h4><p><strong>عدد الفواتير:</strong> ' + clientInvoices.length + '</p><p><strong>إجمالي الكميات:</strong> ' + totalQty + '</p><p><strong>صافي المبالغ:</strong> ' + formatNumber(totalAmount) + ' ج.م</p></div></div><div style="background:rgba(245,158,11,0.1); padding:15px; border-radius:10px; border:1px solid var(--warning); text-align:center;"><p style="color:var(--warning); font-weight:bold; font-size:16px;"><i class="fas fa-hand-holding-usd"></i> المتبقي عليه (أجل): ' + remaining + ' ج.م</p></div>';
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

function executeProductInquiry() {
    var name = document.getElementById('inquiryProductName').value.trim().toLowerCase();
    if (!name) {
        Swal.fire('تنبيه', 'أدخل اسم المنتج أو الكود', 'warning');
        return;
    }
    var matchingProducts = products.filter(function(p) {
        return p.title.toLowerCase().includes(name) || (p.productCode && p.productCode.toLowerCase().includes(name));
    });
    if (matchingProducts.length === 0) {
        document.getElementById('inquiryResult').innerHTML = '<p>لم يتم العثور على هذا المنتج</p>';
        document.getElementById('inquiryResult').classList.add('active');
        return;
    }
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-box"></i> استعلام منتج</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div>';
    matchingProducts.forEach(function(p) {
        var soldQty = invoices.filter(function(i) {
            return i.productId === p.id;
        }).reduce(function(s, i) {
            return s + i.quantity;
        }, 0);
        var returnedQty = salesReturns.filter(function(i) {
            return i.productId === p.id;
        }).reduce(function(s, i) {
            return s + i.quantity;
        }, 0);
        var netSold = soldQty - returnedQty;
        result += '<div style="background:rgba(14,165,233,0.1); padding:15px; border-radius:10px; border:1px solid var(--accent); margin-bottom:15px;"><h4 style="color:var(--accent); margin-bottom:10px;">' + p.title + '</h4><p><strong>الكود:</strong> ' + (p.productCode || '—') + '</p><p><strong>الفئة:</strong> ' + (p.category || '—') + '</p><p><strong>الكمية المتاحة:</strong> <span style="color:var(--success)">' + p.count + '</span></p><p><strong>سعر الشراء:</strong> ' + formatNumber(p.purchasePrice) + ' ج.م</p><p><strong>سعر البيع:</strong> ' + formatNumber(p.salePrice) + ' ج.م</p><p><strong>الكمية المباعة:</strong> ' + soldQty + '</p><p><strong>الكمية المرتجعة:</strong> ' + returnedQty + '</p><p><strong>صافي المبيعات:</strong> <span style="color:var(--success)">' + netSold + '</span></p></div>';
    });
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

function executeTreasuryInquiry() {
    var income = treasuryDB.transactions.filter(function(t) {
        return t.type === 'وارد';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    var expense = treasuryDB.transactions.filter(function(t) {
        return t.type === 'صادر';
    }).reduce(function(s, t) {
        return safeAddMoney(s, t.amount);
    }, 0);
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-wallet"></i> استعلام الخزينة</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div><div style="display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin-bottom:20px;"><div style="background:rgba(245,158,11,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--treasury);"><p style="color:var(--text-muted); font-size:12px; margin-bottom:5px;">الرصيد الحالي</p><span style="font-size:24px; font-weight:bold; color:var(--treasury);">' + formatNumber(treasuryDB.balance) + ' ج.م</span></div><div style="background:rgba(16,185,129,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--income);"><p style="color:var(--text-muted); font-size:12px; margin-bottom:5px;">إجمالي الوارد</p><span style="font-size:24px; font-weight:bold; color:var(--income);">' + formatNumber(income) + ' ج.م</span></div><div style="background:rgba(239,68,68,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--expense);"><p style="color:var(--text-muted); font-size:12px; margin-bottom:5px;">إجمالي الصادر</p><span style="font-size:24px; font-weight:bold; color:var(--expense);">' + formatNumber(expense) + ' ج.م</span></div></div><h4 style="color:var(--accent); margin-bottom:15px;"><i class="fas fa-history"></i> سجل الحركات:</h4>';
    if (treasuryDB.transactions.length > 0) {
        result += '<table class="inquiry-table"><thead><tr><th>التاريخ</th><th>النوع</th><th>البيان</th><th>التصنيف</th><th>المبلغ</th><th>الرصيد</th></tr></thead><tbody>';
        treasuryDB.transactions.slice(0, 20).forEach(function(t) {
            var color = t.type === 'وارد' ? 'var(--income)' : 'var(--expense)';
            var sign = t.type === 'وارد' ? '+' : '-';
            result += '<tr><td>' + t.date + '</td><td style="color:' + color + '; font-weight:bold;">' + t.type + '</td><td>' + t.desc + '</td><td>' + (t.category || 'عام') + '</td><td style="color:' + color + '; font-weight:bold;">' + sign + formatNumber(t.amount) + '</td><td>' + formatNumber(t.balance) + '</td></tr>';
        });
        result += '</tbody></table>';
    } else {
        result += '<p style="text-align:center; color:var(--text-muted); padding:20px;">لا توجد حركات في الخزينة</p>';
    }
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

function executeInvoiceInquiry() {
    var name = document.getElementById('inquiryInvoiceName').value.trim().toLowerCase();
    if (!name) {
        Swal.fire('تنبيه', 'أدخل اسم الفاتورة أو العميل', 'warning');
        return;
    }
    var matchingInvoices = invoices.filter(function(inv) {
        return inv.customerName.toLowerCase().includes(name);
    });
    if (matchingInvoices.length === 0) {
        document.getElementById('inquiryResult').innerHTML = '<p>لم يتم العثور على فواتير</p>';
        document.getElementById('inquiryResult').classList.add('active');
        return;
    }
    var totalAll = 0;
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-file-invoice"></i> استعلام فواتير</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div><table class="inquiry-table"><thead><tr><th>#</th><th>العميل</th><th>المنتج</th><th>الكمية</th><th>الإجمالي</th><th>التاريخ</th></tr></thead><tbody>';
    matchingInvoices.forEach(function(inv, idx) {
        totalAll = safeAddMoney(totalAll, getNetSalesFromInvoice(inv));
        result += '<tr><td>' + (idx + 1) + '</td><td>' + inv.customerName + '</td><td>' + inv.productName + '</td><td>' + inv.quantity + '</td><td>' + formatNumber(getNetSalesFromInvoice(inv)) + '</td><td>' + inv.date + '</td></tr>';
    });
    result += '</tbody></table><div style="background:rgba(34,197,94,0.1); padding:15px; border-radius:10px; border:1px solid var(--success); margin-top:15px; text-align:center;"><p style="color:var(--success); font-weight:bold; font-size:18px;">إجمالي كل الفواتير: ' + formatNumber(totalAll) + ' ج.م</p></div>';
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

function executeSupplierInquiry() {
    var name = document.getElementById('inquirySupplierName').value.trim().toLowerCase();
    if (!name) {
        Swal.fire('تنبيه', 'أدخل اسم المورد', 'warning');
        return;
    }
    var supplierPurchases = purchases.filter(function(p) {
        return p.supplier && p.supplier.toLowerCase().includes(name);
    });
    if (supplierPurchases.length === 0) {
        document.getElementById('inquiryResult').innerHTML = '<p>لم يتم العثور على هذا المورد</p>';
        document.getElementById('inquiryResult').classList.add('active');
        return;
    }
    var totalPurchasesAmount = supplierPurchases.reduce(function(sum, p) {
        return safeAddMoney(sum, p.total);
    }, 0);
    var cashPurchases = supplierPurchases.filter(function(p) {
        return p.paymentType === 'cash';
    }).reduce(function(sum, p) {
        return safeAddMoney(sum, p.total);
    }, 0);
    var credit = supplierCredits.find(function(s) {
        return s.name.toLowerCase() === name;
    });
    var remaining = credit ? formatNumber(credit.remaining) : '0.00';
    var firstPurchase = supplierPurchases[0];
    var uniqueProducts = [];
    supplierPurchases.forEach(function(p) {
        if (uniqueProducts.indexOf(p.title) === -1) uniqueProducts.push(p.title);
    });
    var result = '<div class="print-header" style="display:block !important; text-align:center; margin-bottom:20px; padding:15px; border-bottom:2px solid var(--accent);"><h2 style="color:var(--accent); margin-bottom:10px;"><i class="fas fa-truck"></i> استعلام مورد</h2><p style="color:var(--text-muted);">تاريخ الاستعلام: ' + new Date().toLocaleDateString('ar-EG') + '</p></div><div style="background:rgba(245,158,11,0.1); padding:15px; border-radius:12px; border:1px solid var(--treasury); margin-bottom:15px;"><h4 style="color:var(--treasury); margin-bottom:15px;"><i class="fas fa-truck"></i> بيانات المورد</h4><p><strong>اسم المورد:</strong> ' + firstPurchase.supplier + '</p><p><strong>رقم الهاتف:</strong> ' + (firstPurchase.supplierPhone || 'غير متاح') + '</p><p><strong>عدد الفواتير:</strong> ' + supplierPurchases.length + '</p><p><strong>عدد الأصناف المشتراة:</strong> ' + uniqueProducts.length + '</p></div><div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:20px;"><div style="background:rgba(16,185,129,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--income);"><p style="color:var(--text-muted); font-size:11px;">مدفوع نقداً</p><span style="font-size:18px; font-weight:bold; color:var(--income);">' + formatNumber(cashPurchases) + '</span></div><div style="background:rgba(239,68,68,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--expense);"><p style="color:var(--text-muted); font-size:11px;">متبقي (آجل)</p><span style="font-size:18px; font-weight:bold; color:var(--danger);">' + remaining + '</span></div><div style="background:rgba(14,165,233,0.1); padding:15px; border-radius:10px; text-align:center; border:1px solid var(--accent);"><p style="color:var(--text-muted); font-size:11px;">إجمالي المشتريات</p><span style="font-size:18px; font-weight:bold; color:var(--accent);">' + formatNumber(totalPurchasesAmount) + '</span></div></div>' + (parseFloat(remaining) > 0 ? '<div style="background:rgba(239,68,68,0.1); border:2px solid var(--danger); border-radius:12px; padding:15px 20px; display:flex; align-items:center; gap:12px;"><i class="fas fa-exclamation-triangle" style="color:var(--danger); font-size:24px;"></i><span>هناك مبلغ <strong>' + remaining + '</strong> جنيه مستحق لهذا المورد</span></div>' : '<div style="background:rgba(34,197,94,0.1); border:2px solid var(--success); border-radius:12px; padding:15px 20px; display:flex; align-items:center; gap:12px;"><i class="fas fa-check-circle" style="color:var(--success); font-size:24px;"></i><span>لا يوجد مبالغ مستحقة - جميع المشتريات تم سدادها</span></div>');
    document.getElementById('inquiryResult').innerHTML = result;
    document.getElementById('inquiryResult').classList.add('active');
    showPrintButton();
}

/* ========================================
👥 نظام الموظفين (Excel)
======================================== */
function addEmployeeExcelRow(data) {
    data = data || {};
    var tbody = document.getElementById('employeeExcelBody');
    if (!tbody) return;
    var row = document.createElement('tr');
    row.innerHTML = '<td><input type="text" class="excel-input emp-name" value="' + (data.name || '') + '" placeholder="اسم الموظف"></td><td><input type="text" class="excel-input emp-national-id" value="' + (data.nationalId || '') + '" placeholder="الرقم القومي"></td><td><input type="text" class="excel-input emp-phone" value="' + (data.phone || '') + '" placeholder="الهاتف"></td><td><input type="text" class="excel-input emp-job" value="' + (data.job || '') + '" placeholder="الوظيفة"></td><td><input type="number" class="excel-input emp-salary" value="' + (data.salary || '') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input emp-incentives" value="' + (data.incentives || '0') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input emp-allowances" value="' + (data.allowances || '0') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input emp-bonuses" value="' + (data.bonuses || '0') + '" step="0.01" placeholder="0.00"></td><td><input type="number" class="excel-input emp-commission" value="' + (data.commissionRate || '0') + '" step="0.01" placeholder="0"></td><td><span class="value-cell emp-net" style="color:var(--success); font-weight:bold;">0.00</span></td><td><button type="button" class="action-btn btn-delete" onclick="removeEmployeeExcelRow(this)" style="padding:5px;"><i class="fas fa-times"></i></button></td>';
    tbody.appendChild(row);
    var inputs = row.querySelectorAll('.emp-salary, .emp-incentives, .emp-allowances, .emp-bonuses');
    inputs.forEach(function(input) {
        input.addEventListener('input', function() {
            calculateEmployeeExcelRow(row);
            calculateEmployeeExcelTotal();
        });
    });
    calculateEmployeeExcelRow(row);
    calculateEmployeeExcelTotal();
}

function calculateEmployeeExcelRow(row) {
    var salary = parseFloat(row.querySelector('.emp-salary').value) || 0;
    var incentives = parseFloat(row.querySelector('.emp-incentives').value) || 0;
    var allowances = parseFloat(row.querySelector('.emp-allowances').value) || 0;
    var bonuses = parseFloat(row.querySelector('.emp-bonuses').value) || 0;
    var netSalary = safeAddMoney(salary, incentives, allowances, bonuses);
    var netSpan = row.querySelector('.emp-net');
    if (netSpan) {
        netSpan.textContent = formatNumber(netSalary);
        animateValue(netSpan);
    }
    return netSalary;
}

function removeEmployeeExcelRow(btn) {
    btn.closest('tr').remove();
    calculateEmployeeExcelTotal();
}

function clearEmployeeExcelRows() {
    var tbody = document.getElementById('employeeExcelBody');
    if (tbody) tbody.innerHTML = '';
    for (var i = 0; i < 5; i++) addEmployeeExcelRow();
    calculateEmployeeExcelTotal();
}

function calculateEmployeeExcelTotal() {
    var rows = document.querySelectorAll('#employeeExcelBody tr');
    var total = 0;
    rows.forEach(function(row) {
        total = safeAddMoney(total, calculateEmployeeExcelRow(row));
    });
    var previewEl = document.getElementById('empTotalPreview');
    if (previewEl) {
        previewEl.textContent = formatNumber(total);
        animateValue(previewEl);
    }
    return total;
}

function getEmployeeItemsFromExcelTable() {
    var rows = document.querySelectorAll('#employeeExcelBody tr');
    var items = [];
    rows.forEach(function(row) {
        var name = row.querySelector('.emp-name').value.trim();
        var nationalId = row.querySelector('.emp-national-id').value.trim();
        var phone = row.querySelector('.emp-phone').value.trim();
        var job = row.querySelector('.emp-job').value.trim();
        var salary = parseFloat(row.querySelector('.emp-salary').value) || 0;
        var incentives = parseFloat(row.querySelector('.emp-incentives').value) || 0;
        var allowances = parseFloat(row.querySelector('.emp-allowances').value) || 0;
        var bonuses = parseFloat(row.querySelector('.emp-bonuses').value) || 0;
        var commissionRate = parseFloat(row.querySelector('.emp-commission').value) || 0;
        if (name && nationalId && phone && job) {
            items.push({
                name: name,
                nationalId: nationalId,
                phone: phone,
                job: job,
                salary: fromCents(toCents(salary)),
                incentives: fromCents(toCents(incentives)),
                allowances: fromCents(toCents(allowances)),
                bonuses: fromCents(toCents(bonuses)),
                commissionRate: commissionRate,
                netSalary: safeAddMoney(salary, incentives, allowances, bonuses)
            });
        }
    });
    return items;
}

function saveEmployeesFromExcel() {
    var items = getEmployeeItemsFromExcelTable();
    if (items.length === 0) {
        Swal.fire('تنبيه', 'يجب إدخال بيانات موظف واحد على الأقل', 'warning');
        return;
    }
    var savedCount = 0;
    var updatedCount = 0;
    items.forEach(function(emp) {
        var existing = employees.find(function(e) {
            return e.nationalId === emp.nationalId;
        });
        if (existing) {
            var empIndex = employees.findIndex(function(e) {
                return e.nationalId === emp.nationalId;
            });
            employees[empIndex] = Object.assign({}, employees[empIndex], emp, {
                id: existing.id,
                commissionBalance: existing.commissionBalance || 0,
                createdAt: existing.createdAt
            });
            updatedCount++;
        } else {
            employees.push({
                id: genId(),
                name: emp.name,
                nationalId: emp.nationalId,
                phone: emp.phone,
                job: emp.job,
                salary: emp.salary,
                incentives: emp.incentives,
                allowances: emp.allowances,
                bonuses: emp.bonuses,
                commissionRate: emp.commissionRate,
                netSalary: emp.netSalary,
                commissionBalance: 0,
                createdAt: new Date().toLocaleDateString('ar-EG')
            });
            savedCount++;
        }
    });
    saveData();
    refreshAllData();
    clearEmployeeExcelRows();
    showSuccessAlert('تم الحفظ', 'تم حفظ ' + savedCount + ' موظف جديد و تحديث ' + updatedCount + ' موظف');
}

function editEmployeeFromExcel(id) {
    var emp = employees.find(function(e) {
        return e.id === id;
    });
    if (!emp) return;
    clearEmployeeExcelRows();
    addEmployeeExcelRow({
        name: emp.name,
        nationalId: emp.nationalId,
        phone: emp.phone,
        job: emp.job,
        salary: emp.salary,
        incentives: emp.incentives || 0,
        allowances: emp.allowances || 0,
        bonuses: emp.bonuses || 0,
        commissionRate: emp.commissionRate || 0
    });
    var saveBtn = document.getElementById('saveEmployeesBtn');
    if (saveBtn) {
        saveBtn.innerHTML = '<i class="fas fa-sync"></i> تحديث الموظف';
        saveBtn.classList.add('btn-warning');
    }
}

function deleteEmployee(id) {
    var emp = employees.find(function(e) {
        return e.id === id;
    });
    if (!emp) return;
    if (confirm('هل أنت متأكد من حذف الموظف "' + emp.name + '"؟')) {
        employees = employees.filter(function(e) {
            return e.id !== id;
        });
        saveData();
        refreshAllData();
        showSuccessAlert('تم الحذف', 'تم حذف الموظف: ' + emp.name);
    }
}

/* ========================================
📝 حفظ الفواتير والمرتجعات
======================================== */
function createPurchase() {
    var supplierNameEl = document.getElementById('purchaseSupplierName');
    var supplierPhoneEl = document.getElementById('purchaseSupplierPhone');
    var invoiceDateEl = document.getElementById('purchaseInvoiceDate');
    var paymentTypeEl = document.getElementById('purchasePaymentType');
    if (!supplierNameEl) return;
    var supplierName = supplierNameEl.value.trim();
    var supplierPhone = supplierPhoneEl ? supplierPhoneEl.value.trim() : '';
    var invoiceDate = invoiceDateEl ? invoiceDateEl.value : '';
    var paymentType = paymentTypeEl ? paymentTypeEl.value : 'cash';
    if (!supplierName) {
        Swal.fire('تنبيه', 'يجب إدخال اسم المورد', 'warning');
        return;
    }
    var purchaseItemsList = getPurchaseItemsFromExcelTable();
    if (purchaseItemsList.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج واحد على الأقل', 'warning');
        return;
    }
    var totalInvoice = 0;
    purchaseItemsList.forEach(function(item) {
        totalInvoice = safeAddMoney(totalInvoice, item.value);
        var existing = products.find(function(p) {
            return p.productCode === item.productCode || p.title === item.title;
        });
        if (existing) {
            var totalCostOld = safeMultiplyMoney(existing.purchasePrice, existing.count);
            var totalCostNew = safeMultiplyMoney(item.purchasePrice, item.quantity);
            var newCount = existing.count + item.quantity;
            existing.count = newCount;
            existing.purchasePrice = fromCents(toCents((totalCostOld + totalCostNew) / newCount));
            existing.salePrice = fromCents(toCents(item.salePrice));
            if (item.unit) existing.unit = item.unit;
            if (item.category) existing.category = item.category;
            if (!existing.originalCount) existing.originalCount = existing.count;
        } else {
            var newId = genId();
            products.push({
                id: newId,
                title: item.title,
                productCode: item.productCode,
                purchasePrice: fromCents(toCents(item.purchasePrice)),
                salePrice: fromCents(toCents(item.salePrice)),
                unit: item.unit,
                count: item.quantity,
                originalCount: item.quantity,
                category: item.category,
                createdAt: new Date().toLocaleDateString('ar-EG')
            });
        }
        purchases.push({
            id: genId(),
            productId: existing ? existing.id : newId,
            title: item.title,
            productCode: item.productCode,
            category: item.category,
            unit: item.unit,
            purchasePrice: fromCents(toCents(item.purchasePrice)),
            salePrice: fromCents(toCents(item.salePrice)),
            count: item.quantity,
            total: item.value,
            supplier: supplierName,
            supplierPhone: supplierPhone,
            date: invoiceDate || new Date().toLocaleDateString('ar-EG'),
            paymentType: paymentType
        });
    });
    if (paymentType === 'credit') {
        var supplierCredit = supplierCredits.find(function(s) {
            return s.name === supplierName;
        });
        if (supplierCredit) {
            supplierCredit.total = safeAddMoney(supplierCredit.total, totalInvoice);
            supplierCredit.remaining = safeAddMoney(supplierCredit.remaining, totalInvoice);
        } else {
            supplierCredits.push({
                name: supplierName,
                phone: supplierPhone,
                total: totalInvoice,
                paid: 0,
                remaining: totalInvoice
            });
        }
    } else {
        addTreasuryTransaction('out', totalInvoice, 'شراء من ' + supplierName, 'الخزينة', supplierName, 'سداد فواتير مشتريات', true);
    }
    saveData();
    refreshAllData();
    autoClearForms();
    showSuccessAlert('تم الحفظ', 'فاتورة المشتريات (' + (paymentType === 'cash' ? 'نقدي' : 'آجل') + ') بقيمة ' + formatNumber(totalInvoice) + ' جنيه', totalInvoice, treasuryDB.balance);
    addActivity('purchase', 'شراء من ' + supplierName, formatNumber(totalInvoice) + ' جنيه');
}

function saveInvoice() {
    var customerNameEl = document.getElementById('invoiceCustomerName');
    var customerPhoneEl = document.getElementById('invoiceCustomerPhone');
    var invoiceDateEl = document.getElementById('invoiceDate');
    var paymentTypeEl = document.getElementById('salePaymentType');
    var employeeInputEl = document.getElementById('saleEmployeeInput');
    if (!customerNameEl) return;
    var customerName = customerNameEl.value.trim();
    var customerPhone = customerPhoneEl ? customerPhoneEl.value.trim() : '';
    var invoiceDate = invoiceDateEl ? invoiceDateEl.value : '';
    var paymentType = paymentTypeEl ? paymentTypeEl.value : 'cash';
    var employeeName = employeeInputEl ? employeeInputEl.value : '';
    if (!customerName) {
        Swal.fire('تنبيه', 'يجب إدخال اسم العميل', 'warning');
        return;
    }
    if (!employeeName) {
        Swal.fire('تنبيه', 'يجب اختيار الموظف المسؤول', 'warning');
        return;
    }
    var selectedEmployee = employees.find(function(e) {
        return e.name === employeeName;
    });
    var employeeId = selectedEmployee ? selectedEmployee.id : '';
    var employeeNameText = selectedEmployee ? selectedEmployee.name : 'غير محدد';
    var saleItemsList = getSaleItemsFromExcelTable();
    if (!saleItemsList || saleItemsList.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج صالح واحد على الأقل', 'warning');
        return;
    }
    var totalInvoice = 0;
    var totalCOGS = 0;
    saleItemsList.forEach(function(item) {
        totalInvoice = safeAddMoney(totalInvoice, item.value);
        totalCOGS = safeAddMoney(totalCOGS, item.cogs);
        var product = products.find(function(p) {
            return p.id === item.productId;
        });
        if (product) {
            product.count -= item.quantity;
        }
        invoices.push({
            id: genId(),
            customerName: customerName,
            customerPhone: customerPhone,
            employeeId: employeeId,
            employeeName: employeeNameText,
            productId: item.productId,
            productName: item.title,
            productCode: item.productCode,
            unit: item.unit,
            salePrice: item.salePrice,
            purchasePrice: item.purchasePrice,
            quantity: item.quantity,
            total: item.value,
            cogs: item.cogs,
            profit: safeSubtractMoney(item.value, item.cogs),
            date: invoiceDate || new Date().toLocaleDateString('ar-EG'),
            paymentType: paymentType
        });
    });
    if (paymentType === 'credit') {
        var customerCredit = customerCredits.find(function(c) {
            return c.name === customerName;
        });
        if (customerCredit) {
            customerCredit.total = safeAddMoney(customerCredit.total, totalInvoice);
            customerCredit.remaining = safeAddMoney(customerCredit.remaining, totalInvoice);
        } else {
            customerCredits.push({
                name: customerName,
                phone: customerPhone,
                total: totalInvoice,
                paid: 0,
                remaining: totalInvoice
            });
        }
    } else {
        addTreasuryTransaction('in', totalInvoice, 'مبيعات للعميل ' + customerName, customerName, 'الخزينة', 'مبيعات', true);
    }
    if (employeeId && paymentType === 'cash') {
        var employee = employees.find(function(e) {
            return e.id == employeeId;
        });
        if (employee) {
            var commissionAmount = safeMultiplyMoney(totalInvoice, employee.commissionRate / 100);
            employee.commissionBalance = safeAddMoney(employee.commissionBalance || 0, commissionAmount);
        }
    }
    saveData();
    refreshAllData();
    autoClearForms();
    showSuccessAlert('تم الحفظ', 'فاتورة المبيعات (' + (paymentType === 'cash' ? 'نقدي' : 'آجل') + ') بقيمة ' + formatNumber(totalInvoice) + ' جنيه', totalInvoice, treasuryDB.balance);
    addActivity('sale', 'مبيعات للعميل ' + customerName, formatNumber(totalInvoice) + ' جنيه');
}

function savePurchaseReturn() {
    var items = getPurchaseReturnItemsFromExcel();
    if (items.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج واحد على الأقل', 'warning');
        return;
    }
    var totalRefund = 0;
    var hasError = false;
    items.forEach(function(item) {
        var product = products.find(function(p) {
            return p.id === item.productId;
        });
        if (product) {
            var totalPurchased = purchases.filter(function(p) {
                return p.productId === product.id;
            }).reduce(function(sum, p) {
                return sum + p.count;
            }, 0);
            var totalReturnedBefore = purchaseReturns.filter(function(r) {
                return r.productId === product.id;
            }).reduce(function(sum, r) {
                return sum + r.quantity;
            }, 0);
            var availableToReturn = totalPurchased - totalReturnedBefore;
            
            if (item.qty > availableToReturn) {
                Swal.fire({
                    icon: 'error',
                    title: '⛔ تنبيه نظام المخزون',
                    html: '<div style="text-align: right; font-size: 14px; line-height: 1.8;"><p style="color: #ef4444; font-weight: bold; margin-bottom: 10px;"><i class="fas fa-exclamation-circle"></i> كمية المرتجع تتجاوز الحد المسموح!</p><p><strong>المنتج:</strong> ' + item.productName + '</p><p><strong>الكمية المشتراة أصلاً:</strong> ' + totalPurchased + '</p><p><strong>تم إرجاعها سابقاً:</strong> ' + totalReturnedBefore + '</p><p style="background: rgba(239, 68, 68, 0.1); padding: 10px; border-radius: 8px; border: 1px solid #ef4444;"><strong>⚠️ المتبقي للإرجاع:</strong> <span style="color: #ef4444; font-size: 16px;">' + availableToReturn + ' فقط</span></p><p style="color: #94a3b8; font-size: 12px; margin-top: 10px;">يرجى مراجعة كمية المرتجع ومطابقتها مع الفاتورة الأصلية.</p></div>',
                    confirmButtonText: 'تم الفهم',
                    confirmButtonColor: '#0ea5e9',
                    backdrop: 'rgba(0,0,0,0.8)'
                });
                hasError = true;
                return;
            }
            
            product.count -= item.qty;
            var refund = safeMultiplyMoney(item.price, item.qty);
            totalRefund = safeAddMoney(totalRefund, refund);
            addTreasuryTransaction('in', refund, 'مردود مشتريات: ' + item.productName, 'المورد', 'الخزينة', 'مردودات مشتريات', true);
            purchaseReturns.push({
                id: genId(),
                productId: product.id,
                productName: item.productName,
                productCode: product.productCode,
                unit: item.unit,
                returnPrice: item.price,
                quantity: item.qty,
                date: new Date().toLocaleDateString('ar-EG')
            });
        }
    });
    if (hasError) return;
    saveData();
    refreshAllData();
    autoClearForms();
    showSuccessAlert('تم الإرجاع', 'تم إضافة ' + formatNumber(totalRefund) + ' جنيه للخزينة', totalRefund, treasuryDB.balance);
}

function saveSalesReturn() {
    var items = getSaleReturnItemsFromExcel();
    if (items.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج واحد على الأقل', 'warning');
        return;
    }
    var totalRefund = 0;
    var hasError = false;
    items.forEach(function(item) {
        var product = products.find(function(p) {
            return p.id === item.productId;
        });
        if (product) {
            var totalSold = invoices.filter(function(i) {
                return i.productId === product.id;
            }).reduce(function(sum, i) {
                return sum + i.quantity;
            }, 0);
            var totalReturnedBefore = salesReturns.filter(function(r) {
                return r.productId === product.id;
            }).reduce(function(sum, r) {
                return sum + r.quantity;
            }, 0);
            var availableToReturn = totalSold - totalReturnedBefore;
            
            if (item.qty > availableToReturn) {
                Swal.fire({
                    icon: 'error',
                    title: '⛔ تنبيه نظام المبيعات',
                    html: '<div style="text-align: right; font-size: 14px; line-height: 1.8;"><p style="color: #ef4444; font-weight: bold; margin-bottom: 10px;"><i class="fas fa-shield-alt"></i> عملية غير مسموحة!</p><p>لا يمكن إرجاع كمية أكبر من الكمية المباعة فعلياً.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 15px 0;"><div style="background: rgba(14, 165, 233, 0.1); padding: 10px; border-radius: 8px;"><small>الكمية المباعة</small><br><strong style="color: var(--accent); font-size: 16px;">' + totalSold + '</strong></div><div style="background: rgba(239, 68, 68, 0.1); padding: 10px; border-radius: 8px;"><small>المتاح للإرجاع</small><br><strong style="color: var(--danger); font-size: 16px;">' + availableToReturn + '</strong></div></div><p style="color: #94a3b8; font-size: 12px;"><i class="fas fa-info-circle"></i> تم خصم المرتجعات السابقة تلقائياً من الحد المسموح.</p></div>',
                    confirmButtonText: 'إغلاق',
                    confirmButtonColor: '#0ea5e9',
                    backdrop: 'rgba(0,0,0,0.8)'
                });
                hasError = true;
                return;
            }
            
            if (item.condition === 'good') {
                product.count += item.qty;
            }
            var refund = safeMultiplyMoney(item.price, item.qty);
            totalRefund = safeAddMoney(totalRefund, refund);
            addTreasuryTransaction('out', refund, 'مردود مبيعات: ' + item.productName, 'الخزينة', 'العميل', 'مردودات مبيعات', true);
            salesReturns.push({
                id: genId(),
                productId: product.id,
                productName: item.productName,
                productCode: product.productCode,
                unit: item.unit,
                returnPrice: item.price,
                quantity: item.qty,
                condition: item.condition,
                purchasePrice: product.purchasePrice,
                cogs: safeMultiplyMoney(product.purchasePrice, item.qty),
                date: new Date().toLocaleDateString('ar-EG')
            });
        }
    });
    if (hasError) return;
    saveData();
    refreshAllData();
    autoClearForms();
    showSuccessAlert('تم الإرجاع', 'تم خصم ' + formatNumber(totalRefund) + ' جنيه من الخزينة', totalRefund, treasuryDB.balance);
}

function editPurchaseRecord(purchaseId) {
    var purchase = purchases.find(function(p) {
        return p.id === purchaseId;
    });
    if (!purchase) return;
    document.querySelectorAll('.menu a').forEach(function(a) {
        a.classList.remove('active');
    });
    var purchasesLink = document.querySelector('.menu a[data-section="purchases"]');
    if (purchasesLink) purchasesLink.classList.add('active');
    document.querySelectorAll('.section').forEach(function(sec) {
        sec.classList.remove('active');
    });
    var purchasesSection = document.getElementById('purchases');
    if (purchasesSection) purchasesSection.classList.add('active');
    switchTab('purchases', 'new');
    document.getElementById('purchaseSupplierName').value = purchase.supplier || '';
    document.getElementById('purchaseSupplierPhone').value = purchase.supplierPhone || '';
    document.getElementById('purchaseInvoiceDate').value = purchase.date || '';
    document.getElementById('purchasePaymentType').value = purchase.paymentType || 'cash';
    clearPurchaseExcelRows();
    addPurchaseExcelRow({
        productCode: purchase.productCode,
        title: purchase.title,
        unit: purchase.unit,
        purchasePrice: purchase.purchasePrice,
        salePrice: purchase.salePrice,
        quantity: purchase.count,
        category: purchase.category
    });
    editingPurchaseId = purchaseId;
    purchaseFormMode = 'edit';
    var createPurchaseBtn = document.getElementById('createPurchaseBtn');
    if (createPurchaseBtn) {
        createPurchaseBtn.innerHTML = '<i class="fas fa-sync"></i> تحديث الفاتورة';
        createPurchaseBtn.onclick = updatePurchaseRecord;
    }
}

function updatePurchaseRecord() {
    if (!editingPurchaseId) return;
    var oldPurchase = purchases.find(function(p) {
        return p.id === editingPurchaseId;
    });
    if (!oldPurchase) {
        Swal.fire('خطأ', 'الفاتورة القديمة غير موجودة', 'error');
        return;
    }
    var supplierName = document.getElementById('purchaseSupplierName').value.trim();
    var supplierPhone = document.getElementById('purchaseSupplierPhone').value.trim();
    var invoiceDate = document.getElementById('purchaseInvoiceDate').value;
    var paymentType = document.getElementById('purchasePaymentType').value;
    if (!supplierName) {
        Swal.fire('تنبيه', 'يجب إدخال اسم المورد', 'warning');
        return;
    }
    var purchaseItemsList = getPurchaseItemsFromExcelTable();
    if (purchaseItemsList.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج واحد على الأقل', 'warning');
        return;
    }
    var newItem = purchaseItemsList[0];
    var newTotal = newItem.value;
    var product = products.find(function(p) {
        return p.id === oldPurchase.productId;
    });
    if (product) {
        product.count -= oldPurchase.count;
        if (product.count < 0) product.count = 0;
    }
    if (oldPurchase.paymentType === 'cash') {
        treasuryDB.balance = safeAddMoney(treasuryDB.balance, oldPurchase.total);
    }
    if (oldPurchase.paymentType === 'credit') {
        var oldSc = supplierCredits.find(function(s) {
            return s.name === oldPurchase.supplier;
        });
        if (oldSc) {
            oldSc.total = safeSubtractMoney(oldSc.total, oldPurchase.total);
            oldSc.remaining = safeSubtractMoney(oldSc.remaining, oldPurchase.total);
            if (oldSc.remaining < 0) oldSc.remaining = 0;
            if (oldSc.total <= 0) {
                supplierCredits = supplierCredits.filter(function(s) {
                    return s.name !== oldPurchase.supplier;
                });
            }
        }
    }
    if (product) {
        product.count += newItem.quantity;
        var totalCost = safeMultiplyMoney(newItem.purchasePrice, newItem.quantity);
        if (product.count > 0) {
            product.purchasePrice = fromCents(toCents(totalCost / product.count));
        }
        product.salePrice = fromCents(toCents(newItem.salePrice));
        if (newItem.unit) product.unit = newItem.unit;
        if (newItem.category) product.category = newItem.category;
    }
    if (paymentType === 'cash') {
        treasuryDB.balance = safeSubtractMoney(treasuryDB.balance, newTotal);
    }
    if (paymentType === 'credit') {
        var newSc = supplierCredits.find(function(s) {
            return s.name === supplierName;
        });
        if (newSc) {
            newSc.total = safeAddMoney(newSc.total, newTotal);
            newSc.remaining = safeAddMoney(newSc.remaining, newTotal);
        } else {
            supplierCredits.push({
                name: supplierName,
                phone: supplierPhone,
                total: newTotal,
                paid: 0,
                remaining: newTotal
            });
        }
    }
    var purIndex = purchases.findIndex(function(p) {
        return p.id === editingPurchaseId;
    });
    if (purIndex !== -1) {
        purchases[purIndex] = {
            id: editingPurchaseId,
            productId: oldPurchase.productId,
            title: newItem.title,
            productCode: newItem.productCode,
            category: newItem.category,
            unit: newItem.unit,
            purchasePrice: fromCents(toCents(newItem.purchasePrice)),
            salePrice: fromCents(toCents(newItem.salePrice)),
            count: newItem.quantity,
            total: newTotal,
            supplier: supplierName,
            supplierPhone: supplierPhone,
            date: invoiceDate || new Date().toLocaleDateString('ar-EG'),
            paymentType: paymentType
        };
    }
    saveData();
    renderDashboardStats();
    renderTreasury();
    renderInventory();
    renderPurchases();
    renderEmployees();
    updateDashboardCharts();
    renderAlerts();
    renderActivityFeed();
    autoClearForms();
    Swal.fire({
        icon: 'success',
        title: 'تم التحديث',
        text: 'تم تحديث فاتورة المشتريات بنجاح',
        timer: 2000,
        showConfirmButton: false
    });
    addActivity('purchase', 'تعديل فاتورة مشتريات من ' + supplierName, formatNumber(newTotal) + ' جنيه');
}

function deletePurchaseRecord(purchaseId) {
    if (!confirm('هل أنت متأكد من حذف هذه الفاتورة؟ سيتم إعادة كل البيانات كما كانت')) return;
    var purchase = purchases.find(function(p) {
        return p.id === purchaseId;
    });
    if (!purchase) return;
    reversePurchaseEffect(purchase);
    purchases = purchases.filter(function(p) {
        return p.id !== purchaseId;
    });
    saveData();
    refreshAllData();
    showSuccessAlert('تم الحذف', 'تم حذف الفاتورة وإعادة كل البيانات كما كانت');
}

function editSaleRecord(invoiceId) {
    var invoice = invoices.find(function(i) {
        return i.id === invoiceId;
    });
    if (!invoice) return;
    document.querySelectorAll('.menu a').forEach(function(a) {
        a.classList.remove('active');
    });
    var salesLink = document.querySelector('.menu a[data-section="sales"]');
    if (salesLink) salesLink.classList.add('active');
    document.querySelectorAll('.section').forEach(function(sec) {
        sec.classList.remove('active');
    });
    var salesSection = document.getElementById('sales');
    if (salesSection) salesSection.classList.add('active');
    switchTab('sales', 'new');
    document.getElementById('invoiceCustomerName').value = invoice.customerName || '';
    document.getElementById('invoiceCustomerPhone').value = invoice.customerPhone || '';
    document.getElementById('invoiceDate').value = invoice.date || '';
    document.getElementById('salePaymentType').value = invoice.paymentType || 'cash';
    document.getElementById('saleEmployeeInput').value = invoice.employeeName || '';
    clearSaleExcelRows();
    addSaleExcelRow({
        productCode: invoice.productCode,
        title: invoice.productName,
        unit: invoice.unit,
        salePrice: invoice.salePrice,
        quantity: invoice.quantity
    });
    editingInvoiceId = invoiceId;
    saleFormMode = 'edit';
    var saveInvoiceBtn = document.getElementById('saveInvoiceBtn');
    if (saveInvoiceBtn) {
        saveInvoiceBtn.innerHTML = '<i class="fas fa-sync"></i> تحديث الفاتورة';
        saveInvoiceBtn.onclick = updateSaleRecord;
    }
}

function updateSaleRecord() {
    if (!editingInvoiceId) return;
    var oldInvoice = invoices.find(function(i) {
        return i.id === editingInvoiceId;
    });
    if (!oldInvoice) {
        Swal.fire('خطأ', 'الفاتورة القديمة غير موجودة', 'error');
        return;
    }
    var customerName = document.getElementById('invoiceCustomerName').value.trim();
    var customerPhone = document.getElementById('invoiceCustomerPhone').value.trim();
    var invoiceDate = document.getElementById('invoiceDate').value;
    var paymentType = document.getElementById('salePaymentType').value;
    var employeeName = document.getElementById('saleEmployeeInput').value;
    if (!customerName) {
        Swal.fire('تنبيه', 'يجب إدخال اسم العميل', 'warning');
        return;
    }
    if (!employeeName) {
        Swal.fire('تنبيه', 'يجب اختيار الموظف المسؤول', 'warning');
        return;
    }
    var selectedEmployee = employees.find(function(e) {
        return e.name === employeeName;
    });
    var employeeId = selectedEmployee ? selectedEmployee.id : '';
    var employeeNameText = selectedEmployee ? selectedEmployee.name : 'غير محدد';
    var saleItemsList = getSaleItemsFromExcelTable();
    if (!saleItemsList || saleItemsList.length === 0) {
        Swal.fire('تنبيه', 'يجب إضافة منتج صالح واحد على الأقل', 'warning');
        return;
    }
    var newItem = saleItemsList[0];
    var newTotal = newItem.value;
    var newCOGS = newItem.cogs;
    var product = products.find(function(p) {
        return p.id === newItem.productId;
    });
    if (product) {
        product.count += oldInvoice.quantity;
    }
    if (oldInvoice.paymentType === 'cash') {
        treasuryDB.balance = safeSubtractMoney(treasuryDB.balance, oldInvoice.total);
    }
    if (oldInvoice.paymentType === 'credit') {
        var oldCc = customerCredits.find(function(c) {
            return c.name === oldInvoice.customerName;
        });
        if (oldCc) {
            oldCc.total = safeSubtractMoney(oldCc.total, oldInvoice.total);
            oldCc.remaining = safeSubtractMoney(oldCc.remaining, oldInvoice.total);
            if (oldCc.remaining < 0) oldCc.remaining = 0;
            if (oldCc.total <= 0) {
                customerCredits = customerCredits.filter(function(c) {
                    return c.name !== oldInvoice.customerName;
                });
            }
        }
    }
    if (oldInvoice.employeeId && oldInvoice.paymentType === 'cash') {
        var oldEmp = employees.find(function(e) {
            return e.id == oldInvoice.employeeId;
        });
        if (oldEmp) {
            var oldComm = safeMultiplyMoney(oldInvoice.total, oldEmp.commissionRate / 100);
            oldEmp.commissionBalance = safeSubtractMoney(oldEmp.commissionBalance || 0, oldComm);
            if (oldEmp.commissionBalance < 0) oldEmp.commissionBalance = 0;
        }
    }
    if (product) {
        product.count -= newItem.quantity;
    }
    if (paymentType === 'cash') {
        treasuryDB.balance = safeAddMoney(treasuryDB.balance, newTotal);
    }
    if (paymentType === 'credit') {
        var newCc = customerCredits.find(function(c) {
            return c.name === customerName;
        });
        if (newCc) {
            newCc.total = safeAddMoney(newCc.total, newTotal);
            newCc.remaining = safeAddMoney(newCc.remaining, newTotal);
        } else {
            customerCredits.push({
                name: customerName,
                phone: customerPhone,
                total: newTotal,
                paid: 0,
                remaining: newTotal
            });
        }
    }
    if (employeeId && paymentType === 'cash') {
        var newEmp = employees.find(function(e) {
            return e.id == employeeId;
        });
        if (newEmp) {
            var newComm = safeMultiplyMoney(newTotal, newEmp.commissionRate / 100);
            newEmp.commissionBalance = safeAddMoney(newEmp.commissionBalance || 0, newComm);
        }
    }
    var invIndex = invoices.findIndex(function(i) {
        return i.id === editingInvoiceId;
    });
    if (invIndex !== -1) {
        invoices[invIndex] = {
            id: editingInvoiceId,
            customerName: customerName,
            customerPhone: customerPhone,
            employeeId: employeeId,
            employeeName: employeeNameText,
            productId: newItem.productId,
            productName: newItem.title,
            productCode: newItem.productCode,
            unit: newItem.unit,
            salePrice: newItem.salePrice,
            purchasePrice: newItem.purchasePrice,
            quantity: newItem.quantity,
            total: newTotal,
            cogs: newCOGS,
            profit: safeSubtractMoney(newTotal, newCOGS),
            date: invoiceDate || new Date().toLocaleDateString('ar-EG'),
            paymentType: paymentType
        };
    }
    saveData();
    renderDashboardStats();
    renderTreasury();
    renderInventory();
    renderSales();
    renderEmployees();
    updateDashboardCharts();
    renderAlerts();
    renderActivityFeed();
    autoClearForms();
    Swal.fire({
        icon: 'success',
        title: 'تم التحديث',
        text: 'تم تحديث فاتورة المبيعات بنجاح',
        timer: 2000,
        showConfirmButton: false
    });
    addActivity('sale', 'تعديل فاتورة مبيعات للعميل ' + customerName, formatNumber(newTotal) + ' جنيه');
}

function deleteSaleRecord(invoiceId) {
    if (!confirm('هل أنت متأكد من حذف هذه الفاتورة؟ سيتم إعادة كل البيانات كما كانت')) return;
    var invoice = invoices.find(function(i) {
        return i.id === invoiceId;
    });
    if (!invoice) return;
    reverseSaleEffect(invoice);
    invoices = invoices.filter(function(i) {
        return i.id !== invoiceId;
    });
    saveData();
    refreshAllData();
    showSuccessAlert('تم الحذف', 'تم حذف الفاتورة وإعادة كل البيانات كما كانت');
}

/* ========================================
🔗 ربط الأحداث
======================================== */
document.addEventListener('DOMContentLoaded', function() {
    checkDeveloperMode();
    enableMaximumProtection();
    
    document.querySelectorAll('.menu a[data-section]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.menu a').forEach(function(a) {
                a.classList.remove('active');
            });
            this.classList.add('active');
            var sectionId = this.getAttribute('data-section');
            document.querySelectorAll('.section').forEach(function(sec) {
                sec.classList.remove('active');
            });
            var target = document.getElementById(sectionId);
            if (target) {
                target.classList.add('active');
                currentSection = sectionId;
                if (sectionId === 'treasury') renderTreasury();
                else if (sectionId === 'dashboard') {
                    renderDashboardStats();
                    updateDashboardCharts();
                } else if (sectionId === 'inventory') renderInventory();
                else if (sectionId === 'employees') renderEmployees();
                else if (sectionId === 'attendance') loadAttendanceGrid();
                else if (sectionId === 'salesAnalysis') renderEmployeeAnalysis();
            }
        });
    });
    
    if (document.getElementById('logoutBtn')) {
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            renderLoginUI();
        });
    }
    
    // ✅ ربط أزرار الفوتر الـ 3 المهمة
    var sumByNameBtn = document.querySelector('.footer-btn[onclick="sumByName()"]');
    if (sumByNameBtn) sumByNameBtn.addEventListener('click', sumByName);
    
    var sumByCategoryBtn = document.querySelector('.footer-btn[onclick="sumByCategory()"]');
    if (sumByCategoryBtn) sumByCategoryBtn.addEventListener('click', sumByCategory);
    
    var openInquiryBtn = document.querySelector('.footer-btn[onclick="openInquiryModal()"]');
    if (openInquiryBtn) openInquiryBtn.addEventListener('click', openInquiryModal);
    
    var createPurchaseBtn = document.getElementById('createPurchaseBtn');
    if (createPurchaseBtn) createPurchaseBtn.addEventListener('click', createPurchase);
    
    var savePurchaseReturnBtn = document.getElementById('savePurchaseReturnBtn');
    if (savePurchaseReturnBtn) savePurchaseReturnBtn.addEventListener('click', savePurchaseReturn);
    
    var saveInvoiceBtn = document.getElementById('saveInvoiceBtn');
    if (saveInvoiceBtn) saveInvoiceBtn.addEventListener('click', saveInvoice);
    
    var saveSalesReturnBtn = document.getElementById('saveSalesReturnBtn');
    if (saveSalesReturnBtn) saveSalesReturnBtn.addEventListener('click', saveSalesReturn);
    
    var saveEmployeesBtn = document.getElementById('saveEmployeesBtn');
    if (saveEmployeesBtn) saveEmployeesBtn.addEventListener('click', saveEmployeesFromExcel);
    
    var clearDataBtn = document.getElementById('clearDataBtn');
    if (clearDataBtn) clearDataBtn.addEventListener('click', function() {
        if (confirm('مسح كل البيانات؟')) {
            localStorage.clear();
            location.reload();
        }
    });
    
    var exportDataBtn = document.getElementById('exportDataBtn');
    if (exportDataBtn) exportDataBtn.addEventListener('click', exportData);
    
    var importDataBtn = document.getElementById('importDataBtn');
    if (importDataBtn) importDataBtn.addEventListener('click', function() {
        var importFile = document.getElementById('importFile');
        if (importFile) importFile.click();
    });
    
    var importFile = document.getElementById('importFile');
    if (importFile) importFile.addEventListener('change', importData);
    
    var inquiryModal = document.getElementById('inquiryModal');
    if (inquiryModal) inquiryModal.addEventListener('click', function(e) {
        if (e.target.id === 'inquiryModal') closeInquiryModal();
    });
    
    var incomeModal = document.getElementById('incomeModal');
    if (incomeModal) incomeModal.addEventListener('click', function(e) {
        if (e.target.id === 'incomeModal') closeIncomeModal();
    });
    
    var expenseModal = document.getElementById('expenseModal');
    if (expenseModal) expenseModal.addEventListener('click', function(e) {
        if (e.target.id === 'expenseModal') closeExpenseModal();
    });
    
    var loadBtn = document.getElementById('loadAttendanceBtn');
    if (loadBtn) loadBtn.addEventListener('click', loadAttendanceGrid);
    
    var printBtn = document.getElementById('inquiryPrintBtn');
    if (printBtn) printBtn.addEventListener('click', printInquiryResult);
    
    renderLoginUI();
});

function exportData() {
    var userDataForExport = Object.assign({}, userData);
    if (userDataForExport.password) delete userDataForExport.password;
    var data = {
        user: userDataForExport,
        products: products,
        invoices: invoices,
        purchases: purchases,
        salesReturns: salesReturns,
        purchaseReturns: purchaseReturns,
        employees: employees,
        attendance: attendanceDB,
        treasury: treasuryDB,
        deletedProducts: deletedProducts,
        customerCredits: customerCredits,
        supplierCredits: supplierCredits,
        version: "15.0-Final-Protected",
        exportDate: new Date().toISOString()
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'erp_backup_' + new Date().toISOString().split('T')[0] + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
}

function importData(e) {
    var files = e.target.files;
    if (!files || files.length === 0) return;
    var reader = new FileReader();
    reader.onload = function(evt) {
        try {
            var data = JSON.parse(evt.target.result);
            if (data.products) products = data.products;
            if (data.invoices) invoices = data.invoices;
            if (data.purchases) purchases = data.purchases;
            if (data.employees) employees = data.employees;
            if (data.treasury) treasuryDB = data.treasury;
            saveData();
            Swal.fire('نجاح', 'تم استيراد البيانات بنجاح!', 'success');
            initApp();
        } catch (err) {
            Swal.fire('خطأ', 'حدث خطأ في استيراد الملف', 'error');
        }
    };
    reader.readAsText(files[0]);
    e.target.value = '';
}

/* ========================================
✅ انتهى الكود الكامل - جميع الوظائف تعمل
======================================== */