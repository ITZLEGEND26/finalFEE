// // Trip Checklist Functionality for ExploreEase

// console.log('===== checklist.js Loading =====');

// function initializeChecklist() {
//     // Initialize category buttons
//     const categoryButtons = document.querySelectorAll('.category-btn');
//     categoryButtons.forEach(btn => {
//         btn.addEventListener('click', function() {
//             window.toggleCategory(this);
//         });
//     });

//     // Initialize checkboxes
//     const checkboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
//     checkboxes.forEach(checkbox => {
//         checkbox.addEventListener('change', function() {
//             window.updateChecklistProgress();
//             window.saveChecklistState();
//         });
//     });

//     // Initialize delete buttons
//     const deleteButtons = document.querySelectorAll('.delete-btn');
//     deleteButtons.forEach(btn => {
//         btn.addEventListener('click', function() {
//             window.deleteItem(this);
//         });
//     });

//     // Initialize add item button
//     const addItemBtn = document.querySelector('.add-item-form button');
//     if (addItemBtn) {
//         addItemBtn.addEventListener('click', window.addCustomItem);
//     }

//     // Enter key to add item
//     const newItemInput = document.getElementById('newItemInput');
//     if (newItemInput) {
//         newItemInput.addEventListener('keypress', function(e) {
//             if (e.key === 'Enter') {
//                 window.addCustomItem();
//             }
//         });
//     }

//     // Initialize action buttons
//     const resetBtn = document.querySelector('.action-buttons .btn-primary');
//     if (resetBtn) {
//         resetBtn.addEventListener('click', window.resetChecklist);
//     }

//     const downloadBtn = document.querySelector('.action-buttons .btn-secondary');
//     if (downloadBtn) {
//         downloadBtn.addEventListener('click', window.downloadChecklist);
//     }

//     // Load saved state
//     window.loadChecklistState();
//     window.updateChecklistProgress();
// }

// window.initializeChecklist = initializeChecklist;

// window.toggleCategory = function(btn) {
//     const categoryItems = btn.nextElementSibling;

//     if (categoryItems.style.display === 'none' || categoryItems.style.display === '') {
//         categoryItems.style.display = 'block';
//         btn.classList.add('active');
//     } else {
//         categoryItems.style.display = 'none';
//         btn.classList.remove('active');
//     }
// };

// window.deleteItem = function(deleteBtn) {
//     const itemLabel = deleteBtn.parentElement;
//     const itemText = itemLabel.querySelector('span').textContent;

//     itemLabel.style.opacity = '0';
//     itemLabel.style.transform = 'translateX(20px)';

//     setTimeout(() => {
//         itemLabel.remove();
        
//         const isCustom = itemLabel.closest('.custom-items-category') !== null;
//         if (!isCustom) {
//             let deletedItems = JSON.parse(localStorage.getItem('checklistDeletedItems') || '[]');
//             if (!deletedItems.includes(itemText)) {
//                 deletedItems.push(itemText);
//                 localStorage.setItem('checklistDeletedItems', JSON.stringify(deletedItems));
//             }
//         }
        
//         window.updateChecklistProgress();
//         window.saveChecklistState();
//         if (typeof showNotification === 'function') {
//             showNotification(itemText + ' removed from checklist', 'success');
//         }
//     }, 300);
// };

// window.addCustomItem = function() {
//     const input = document.getElementById('newItemInput');
//     const itemText = input.value.trim();

//     // Validation
//     if (!itemText) {
//         if (typeof showNotification === 'function') {
//             showNotification('Please enter an item', 'error');
//         }
//         return;
//     }

//     if (itemText.length < 2) {
//         if (typeof showNotification === 'function') {
//             showNotification('Item must be at least 2 characters', 'error');
//         }
//         return;
//     }

//     if (itemText.length > 50) {
//         if (typeof showNotification === 'function') {
//             showNotification('Item must not exceed 50 characters', 'error');
//         }
//         return;
//     }

//     // Check if item already exists
//     const allItems = document.querySelectorAll('.item-checkbox span');
//     for (let item of allItems) {
//         if (item.textContent.toLowerCase() === itemText.toLowerCase()) {
//             if (typeof showNotification === 'function') {
//                 showNotification('This item already exists in your checklist', 'error');
//             }
//             return;
//         }
//     }

//     // Find or create custom items section
//     let customCategory = document.querySelector('.custom-items-category');

//     if (!customCategory) {
//         // Create custom category if it doesn't exist
//         const presetsContainer = document.querySelector('.preset-categories');
//         customCategory = document.createElement('div');
//         customCategory.className = 'category custom-items-category';
//         customCategory.innerHTML = `
//             <button class="category-btn">✨ Custom Items</button>
//             <div class="category-items" id="customItems" style="display: block;"></div>
//         `;
//         presetsContainer.insertBefore(customCategory, presetsContainer.firstChild);

//         // Add click listener to new category button
//         customCategory.querySelector('.category-btn').addEventListener('click', function() {
//             window.toggleCategory(this);
//         });
//     }

//     // Create new item
//     const customItemsDiv = document.getElementById('customItems');
//     const newItem = document.createElement('label');
//     newItem.className = 'item-checkbox';
//     newItem.innerHTML = `
//         <input type="checkbox">
//         <span>${itemText}</span>
//         <button class="delete-btn">×</button>
//     `;

//     // Add delete functionality
//     const deleteBtn = newItem.querySelector('.delete-btn');
//     deleteBtn.addEventListener('click', function() {
//         window.deleteItem(this);
//     });

//     // Add checkbox change listener
//     const checkbox = newItem.querySelector('input[type="checkbox"]');
//     checkbox.addEventListener('change', function() {
//         window.updateChecklistProgress();
//         window.saveChecklistState();
//     });

//     customItemsDiv.appendChild(newItem);

//     // Clear input
//     input.value = '';

//     window.updateChecklistProgress();
//     window.saveChecklistState();
//     if (typeof showNotification === 'function') {
//         showNotification(itemText + ' added to checklist!', 'success');
//     }
// };

// window.updateChecklistProgress = function() {
//     const allCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
//     const checkedCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');

//     if (allCheckboxes.length === 0) {
//         return;
//     }

//     const progress = (checkedCheckboxes.length / allCheckboxes.length) * 100;

//     // Update visual progress (if progress bar exists)
//     window.updateProgressBar(progress, checkedCheckboxes.length, allCheckboxes.length);

//     // Check if all items are checked
//     if (checkedCheckboxes.length === allCheckboxes.length && allCheckboxes.length > 0) {
//         if (typeof showNotification === 'function') {
//             showNotification('🎉 You\'ve completed your checklist! Happy travels!', 'success');
//         }
//     }
// };

// window.updateProgressBar = function(percentage, checked, total) {
//     // Update progress bar fill
//     const progressFill = document.getElementById('progressFill');
//     if (progressFill) {
//         progressFill.style.width = percentage + '%';
//     }

//     // Update progress percentage
//     const progressPercent = document.getElementById('progressPercent');
//     if (progressPercent) {
//         progressPercent.textContent = Math.round(percentage) + '%';
//     }

//     // Update stats
//     const totalItemsEl = document.getElementById('totalItems');
//     if (totalItemsEl) {
//         totalItemsEl.textContent = total;
//     }

//     const completedItemsEl = document.getElementById('completedItems');
//     if (completedItemsEl) {
//         completedItemsEl.textContent = checked;
//     }

//     const remainingItemsEl = document.getElementById('remainingItems');
//     if (remainingItemsEl) {
//         remainingItemsEl.textContent = total - checked;
//     }
// };

// window.saveChecklistState = function() {
//     const checklistState = {};

//     // Get all categories
//     const categories = document.querySelectorAll('.category');

//     categories.forEach(category => {
//         const categoryTitle = category.querySelector('.category-btn').textContent.trim();
//         const items = category.querySelectorAll('.item-checkbox');

//         checklistState[categoryTitle] = [];

//         items.forEach(item => {
//             const checkbox = item.querySelector('input[type="checkbox"]');
//             const text = item.querySelector('span').textContent;

//             checklistState[categoryTitle].push({
//                 text: text,
//                 checked: checkbox.checked
//             });
//         });
//     });

//     // Save to localStorage
//     localStorage.setItem('checklistState', JSON.stringify(checklistState));
// };

// window.loadChecklistState = function() {
//     // Remove permanently deleted items first
//     const deletedItemsStr = localStorage.getItem('checklistDeletedItems');
//     if (deletedItemsStr) {
//         try {
//             const deletedItems = JSON.parse(deletedItemsStr);
//             const allLabels = document.querySelectorAll('.item-checkbox');
//             allLabels.forEach(label => {
//                 const text = label.querySelector('span').textContent;
//                 if (deletedItems.includes(text)) {
//                     label.remove();
//                 }
//             });
//         } catch(e) {
//             console.error('Error parsing deleted items', e);
//         }
//     }

//     const savedState = localStorage.getItem('checklistState');

//     if (!savedState) {
//         return;
//     }

//     try {
//         const checklistState = JSON.parse(savedState);

//         // Restore checked items
//         Object.keys(checklistState).forEach(categoryTitle => {
//             const items = checklistState[categoryTitle];

//             if (categoryTitle === '✨ Custom Items' && items.length > 0) {
//                 // Recreate custom category
//                 let customCategory = document.querySelector('.custom-items-category');
//                 if (!customCategory) {
//                     const presetsContainer = document.querySelector('.preset-categories');
//                     customCategory = document.createElement('div');
//                     customCategory.className = 'category custom-items-category';
//                     customCategory.innerHTML = `
//                         <button class="category-btn">✨ Custom Items</button>
//                         <div class="category-items" id="customItems" style="display: block;"></div>
//                     `;
//                     presetsContainer.insertBefore(customCategory, presetsContainer.firstChild);

//                     customCategory.querySelector('.category-btn').addEventListener('click', function() {
//                         window.toggleCategory(this);
//                     });
//                 }

//                 const customItemsDiv = document.getElementById('customItems');
//                 customItemsDiv.innerHTML = ''; // clear existing
                
//                 items.forEach(item => {
//                     const newItem = document.createElement('label');
//                     newItem.className = 'item-checkbox';
//                     newItem.innerHTML = `
//                         <input type="checkbox" ${item.checked ? 'checked' : ''}>
//                         <span>${item.text}</span>
//                         <button class="delete-btn">×</button>
//                     `;
                    
//                     const deleteBtn = newItem.querySelector('.delete-btn');
//                     deleteBtn.addEventListener('click', function() {
//                         window.deleteItem(this);
//                     });
                    
//                     const checkbox = newItem.querySelector('input[type="checkbox"]');
//                     checkbox.addEventListener('change', function() {
//                         window.updateChecklistProgress();
//                         window.saveChecklistState();
//                     });
                    
//                     customItemsDiv.appendChild(newItem);
//                 });
//             } else {
//                 const categoryButtons = document.querySelectorAll('.category-btn');

//                 categoryButtons.forEach(btn => {
//                     if (btn.textContent.includes(categoryTitle)) {
//                         const category = btn.parentElement;
//                         const checkboxes = category.querySelectorAll('.item-checkbox');

//                         checkboxes.forEach(checkbox => {
//                             const text = checkbox.querySelector('span').textContent;
//                             const savedItem = items.find(item => item.text === text);

//                             if (savedItem && savedItem.checked) {
//                                 checkbox.querySelector('input[type="checkbox"]').checked = true;
//                             }
//                         });
//                     }
//                 });
//             }
//         });
//     } catch (error) {
//         console.error('Error loading checklist state:', error);
//     }
// };

// // Add CSS styling for smooth transitions
// const style = document.createElement('style');
// style.textContent = `
//     .item-checkbox {
//         transition: opacity 0.3s ease, transform 0.3s ease;
//     }
    
//     .category-btn {
//         cursor: pointer;
//         padding: 10px;
//         background: white;
//         border: 1px solid #ddd;
//         border-radius: 4px;
//         width: 100%;
//         text-align: left;
//         font-weight: 500;
//         transition: all 0.3s ease;
//     }
    
//     .category-btn:hover {
//         background: #f9f9f9;
//         border-color: #667eea;
//     }
    
//     .category-btn.active {
//         background: #f0f0f0;
//     }

//     .category-items {
//         display: none;
//     }

//     .category-items.show {
//         display: block;
//     }
// `;
// document.head.appendChild(style);

// // Initialize the checklist
// function startInitialization() {
//     console.log('startInitialization called');
//     const requirementsSection = document.querySelector('.requirements-section');
//     if (requirementsSection) {
//         console.log('Requirements section found, calling initializeChecklist');
//         window.initializeChecklist();
//     } else {
//         console.log('Requirements section not found');
//     }
// }

// // Check if DOM is already ready
// if (document.readyState === 'loading') {
//     console.log('DOM is loading, waiting for DOMContentLoaded');
//     document.addEventListener('DOMContentLoaded', startInitialization);
// } else {
//     console.log('DOM already loaded, initializing immediately');
//     startInitialization();
// }

// console.log('===== checklist.js Loaded Successfully =====');

// window.resetChecklist = function() {
//     if (confirm('Are you sure you want to reset the entire checklist? This action cannot be undone.')) {
//         // Reset localStorage entirely
//         localStorage.removeItem('checklistState');
//         localStorage.removeItem('checklistDeletedItems');

//         if (typeof showNotification === 'function') {
//             showNotification('Checklist has been reset!', 'success');
//         }

//         setTimeout(() => {
//             window.location.reload();
//         }, 800);
//     }
// };

// window.downloadChecklist = function() {
//     try {
//         const categories = document.querySelectorAll('.category');
//         let checklistContent = 'ExploreEase Trip Checklist\n';
//         checklistContent += '========================\n\n';
//         checklistContent += 'Generated on: ' + new Date().toLocaleString() + '\n\n';

//         categories.forEach(category => {
//             const categoryTitle = category.querySelector('.category-btn').textContent.trim();
//             const items = category.querySelectorAll('.item-checkbox');

//             checklistContent += categoryTitle + '\n';
//             checklistContent += '-'.repeat(categoryTitle.length) + '\n';

//             items.forEach(item => {
//                 const checkbox = item.querySelector('input[type="checkbox"]');
//                 const text = item.querySelector('span').textContent;
//                 const status = checkbox.checked ? '[✓]' : '[ ]';
//                 checklistContent += status + ' ' + text + '\n';
//             });

//             checklistContent += '\n';
//         });

//         // Get progress info
//         const allCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
//         const checkedCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');
//         const percentage = allCheckboxes.length > 0 ? Math.round((checkedCheckboxes.length / allCheckboxes.length) * 100) : 0;

//         checklistContent += '\nProgress Summary\n';
//         checklistContent += '================\n';
//         checklistContent += 'Completed: ' + checkedCheckboxes.length + '/' + allCheckboxes.length + ' items (' + percentage + '%)\n';

//         // Create a blob and download
//         const blob = new Blob([checklistContent], { type: 'text/plain' });
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = 'trip-checklist-' + new Date().toISOString().slice(0, 10) + '.txt';
//         document.body.appendChild(a);
//         a.click();
//         window.URL.revokeObjectURL(url);
//         document.body.removeChild(a);

//         if (typeof showNotification === 'function') {
//             showNotification('Checklist downloaded successfully!', 'success');
//         }
//     } catch (error) {
//         console.error('Error downloading checklist:', error);
//         if (typeof showNotification === 'function') {
//             showNotification('Failed to download checklist', 'error');
//         }
//     }
// };


// // ── Notification ──────────────────────────────────────────────
// function showNotification(message, type = 'success') {
//     const toast = document.getElementById('toast');
//     toast.textContent = message;
//     toast.className = 'toast ' + type + ' show';
//     clearTimeout(toast._timer);
//     toast._timer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
// }
 
// // ── Progress ──────────────────────────────────────────────────
// function updateProgress() {
//     const all = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
//     const checked = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');
//     const total = all.length;
//     const done = checked.length;
//     const pct = total === 0 ? 0 : Math.round((done / total) * 100);
 
//     document.getElementById('progressFill').style.width = pct + '%';
//     document.getElementById('progressPercent').textContent = pct + '%';
//     document.getElementById('totalItems').textContent = total;
//     document.getElementById('completedItems').textContent = done;
//     document.getElementById('remainingItems').textContent = total - done;
 
//     if (total > 0 && done === total) {
//         showNotification('🎉 You\'ve completed your checklist! Happy travels!', 'success');
//     }
// }
 
// // ── Save / Load ───────────────────────────────────────────────
// function saveState() {
//     const state = { deleted: [], custom: [], checked: [] };
 
//     // collect deleted preset item texts
//     // We track only what's checked (deleted items are gone from DOM)
//     document.querySelectorAll('.item-checkbox').forEach(label => {
//         const text = label.querySelector('span').textContent;
//         const isChecked = label.querySelector('input').checked;
//         const isCustom = label.closest('.custom-items-category') !== null;
//         if (isCustom) {
//             state.custom.push({ text, checked: isChecked });
//         } else if (isChecked) {
//             state.checked.push(text);
//         }
//     });
 
//     // Also store which preset items were deleted by comparing to originals
//     state.deleted = getDeletedPresets();
//     localStorage.setItem('exploreease_checklist', JSON.stringify(state));
// }
 
// // track original preset texts
// const PRESET_ITEMS = [];
// document.querySelectorAll('.preset-categories .item-checkbox span').forEach(s => PRESET_ITEMS.push(s.textContent));
 
// function getDeletedPresets() {
//     const current = [];
//     document.querySelectorAll('.preset-categories:not(.custom-items-category) .item-checkbox span').forEach(s => current.push(s.textContent));
//     return PRESET_ITEMS.filter(t => !current.includes(t));
// }
 
// function loadState() {
//     const raw = localStorage.getItem('exploreease_checklist');
//     if (!raw) return;
//     try {
//         const state = JSON.parse(raw);
 
//         // Remove deleted preset items
//         if (state.deleted && state.deleted.length) {
//             document.querySelectorAll('.preset-categories .item-checkbox').forEach(label => {
//                 const text = label.querySelector('span').textContent;
//                 if (state.deleted.includes(text)) label.remove();
//             });
//         }
 
//         // Restore checked presets
//         if (state.checked && state.checked.length) {
//             document.querySelectorAll('.preset-categories .item-checkbox').forEach(label => {
//                 const text = label.querySelector('span').textContent;
//                 if (state.checked.includes(text)) {
//                     label.querySelector('input').checked = true;
//                 }
//             });
//         }
 
//         // Restore custom items
//         if (state.custom && state.custom.length) {
//             state.custom.forEach(item => createCustomItem(item.text, item.checked, false));
//         }
//     } catch(e) { console.error(e); }
// }
 
// // ── Category toggle ───────────────────────────────────────────
// function bindCategoryBtn(btn) {
//     btn.addEventListener('click', function() {
//         const items = this.nextElementSibling;
//         const isOpen = items.classList.contains('open');
//         items.classList.toggle('open', !isOpen);
//         this.classList.toggle('open', !isOpen);
//     });
// }
 
// // ── Delete item ───────────────────────────────────────────────
// function bindDeleteBtn(btn) {
//     btn.addEventListener('click', function(e) {
//         e.preventDefault();       // don't trigger label's checkbox
//         e.stopPropagation();
//         const label = this.closest('.item-checkbox');
//         const text = label.querySelector('span').textContent;
//         label.style.opacity = '0';
//         label.style.transform = 'translateX(20px)';
//         setTimeout(() => {
//             label.remove();
//             updateProgress();
//             saveState();
//             showNotification(text + ' removed', 'success');
//         }, 280);
//     });
// }
 
// // ── Create custom item ────────────────────────────────────────
// function createCustomItem(text, checked = false, save = true) {
//     // Ensure custom category exists
//     let customCat = document.querySelector('.custom-items-category');
//     if (!customCat) {
//         customCat = document.createElement('div');
//         customCat.className = 'category custom-items-category';
//         customCat.innerHTML = `
//             <button class="category-btn open">✨ Custom Items</button>
//             <div class="category-items open" id="customItems"></div>
//         `;
//         document.getElementById('presetCategories').insertBefore(customCat, document.getElementById('presetCategories').firstChild);
//         bindCategoryBtn(customCat.querySelector('.category-btn'));
//     }
 
//     const customDiv = customCat.querySelector('.category-items');
//     const label = document.createElement('label');
//     label.className = 'item-checkbox';
//     label.innerHTML = `
//         <input type="checkbox" ${checked ? 'checked' : ''}>
//         <span>${text}</span>
//         <button class="delete-btn" type="button">×</button>
//     `;
//     label.querySelector('input').addEventListener('change', () => { updateProgress(); saveState(); });
//     bindDeleteBtn(label.querySelector('.delete-btn'));
//     customDiv.appendChild(label);
 
//     if (save) { updateProgress(); saveState(); }
// }
 
// // ── Add item handler ──────────────────────────────────────────
// document.getElementById('addItemBtn').addEventListener('click', addCustomItemFromInput);
// document.getElementById('newItemInput').addEventListener('keypress', function(e) {
//     if (e.key === 'Enter') addCustomItemFromInput();
// });
 
// function addCustomItemFromInput() {
//     const input = document.getElementById('newItemInput');
//     const text = input.value.trim();
 
//     if (!text) { showNotification('Please enter an item', 'error'); return; }
//     if (text.length < 2) { showNotification('Item must be at least 2 characters', 'error'); return; }
 
//     // Duplicate check
//     const existing = document.querySelectorAll('.item-checkbox span');
//     for (const s of existing) {
//         if (s.textContent.toLowerCase() === text.toLowerCase()) {
//             showNotification('This item already exists', 'error');
//             return;
//         }
//     }
 
//     createCustomItem(text);
//     input.value = '';
//     showNotification(text + ' added to checklist!', 'success');
// }
 
// // ── Reset ─────────────────────────────────────────────────────
// document.getElementById('resetBtn').addEventListener('click', function() {
//     // Uncheck all checkboxes
//     document.querySelectorAll('.item-checkbox input[type="checkbox"]').forEach(cb => cb.checked = false);
//     // Remove custom items category entirely
//     const customCat = document.querySelector('.custom-items-category');
//     if (customCat) customCat.remove();
//     // Clear saved state
//     localStorage.removeItem('exploreease_checklist');
//     updateProgress();
//     showNotification('Checklist has been reset!', 'success');
// });
 
// // ── Download ──────────────────────────────────────────────────
// document.getElementById('downloadBtn').addEventListener('click', function() {
//     let txt = 'ExploreEase Trip Checklist\n========================\n';
//     txt += 'Generated: ' + new Date().toLocaleString() + '\n\n';
//     document.querySelectorAll('.category').forEach(cat => {
//         const title = cat.querySelector('.category-btn').textContent.trim();
//         txt += title + '\n' + '-'.repeat(title.length) + '\n';
//         cat.querySelectorAll('.item-checkbox').forEach(item => {
//             const done = item.querySelector('input').checked ? '[✓]' : '[ ]';
//             txt += done + ' ' + item.querySelector('span').textContent + '\n';
//         });
//         txt += '\n';
//     });
//     const all = document.querySelectorAll('.item-checkbox input');
//     const done = document.querySelectorAll('.item-checkbox input:checked');
//     txt += `\nSummary: ${done.length}/${all.length} items completed\n`;
 
//     const a = document.createElement('a');
//     a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
//     a.download = 'trip-checklist-' + new Date().toISOString().slice(0,10) + '.txt';
//     a.click();
//     showNotification('Checklist downloaded!', 'success');
// });
 
// // ── Bootstrap ─────────────────────────────────────────────────
// // Bind all preset category buttons
// document.querySelectorAll('.preset-categories .category-btn').forEach(bindCategoryBtn);
 
// // Bind all preset delete buttons
// document.querySelectorAll('.preset-categories .delete-btn').forEach(bindDeleteBtn);
 
// // Bind preset checkbox changes
// document.querySelectorAll('.preset-categories .item-checkbox input').forEach(cb => {
//     cb.addEventListener('change', () => { updateProgress(); saveState(); });
// });
 
// // Load saved state then update progress
// loadState();
// updateProgress();


 
// <!-- Toast -->
// <div class="toast" id="toast"></div>
 

// ── Notification ──────────────────────────────────────────────
function showNotification(message, type = 'success') {
    const toast = document.getElementById('toast');
    clearTimeout(toast._timer);
    toast.className = 'toast';
    toast.textContent = message;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            toast.classList.add(type, 'show');
        });
    });
    toast._timer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
}
 
// ── Progress ──────────────────────────────────────────────────
function updateProgress() {
    const all = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
    const checked = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');
    const total = all.length;
    const done = checked.length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
 
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressPercent').textContent = pct + '%';
    document.getElementById('totalItems').textContent = total;
    document.getElementById('completedItems').textContent = done;
    document.getElementById('remainingItems').textContent = total - done;
 
    if (total > 0 && done === total) {
        showNotification('🎉 You\'ve completed your checklist! Happy travels!', 'success');
    }
}
 
// ── Save / Load ───────────────────────────────────────────────
function saveState() {
    const state = { deleted: [], custom: [], checked: [] };
 
    // collect deleted preset item texts
    // We track only what's checked (deleted items are gone from DOM)
    document.querySelectorAll('.item-checkbox').forEach(label => {
        const text = label.querySelector('span').textContent;
        const isChecked = label.querySelector('input').checked;
        const isCustom = label.closest('.custom-items-category') !== null;
        if (isCustom) {
            state.custom.push({ text, checked: isChecked });
        } else if (isChecked) {
            state.checked.push(text);
        }
    });
 
    // Also store which preset items were deleted by comparing to originals
    state.deleted = getDeletedPresets();
    localStorage.setItem('exploreease_checklist', JSON.stringify(state));
}
 
// track original preset texts
const PRESET_ITEMS = [];
document.querySelectorAll('.preset-categories .item-checkbox span').forEach(s => PRESET_ITEMS.push(s.textContent));
 
function getDeletedPresets() {
    const current = [];
    document.querySelectorAll('.preset-categories:not(.custom-items-category) .item-checkbox span').forEach(s => current.push(s.textContent));
    return PRESET_ITEMS.filter(t => !current.includes(t));
}
 
function loadState() {
    const raw = localStorage.getItem('exploreease_checklist');
    if (!raw) return;
    try {
        const state = JSON.parse(raw);
 
        // Remove deleted preset items
        if (state.deleted && state.deleted.length) {
            document.querySelectorAll('.preset-categories .item-checkbox').forEach(label => {
                const text = label.querySelector('span').textContent;
                if (state.deleted.includes(text)) label.remove();
            });
        }
 
        // Restore checked presets
        if (state.checked && state.checked.length) {
            document.querySelectorAll('.preset-categories .item-checkbox').forEach(label => {
                const text = label.querySelector('span').textContent;
                if (state.checked.includes(text)) {
                    label.querySelector('input').checked = true;
                }
            });
        }
 
        // Restore custom items
        if (state.custom && state.custom.length) {
            state.custom.forEach(item => createCustomItem(item.text, item.checked, false));
        }
    } catch(e) { console.error(e); }
}
 
// ── Category toggle ───────────────────────────────────────────
function bindCategoryBtn(btn) {
    btn.addEventListener('click', function() {
        const items = this.nextElementSibling;
        const isOpen = items.classList.contains('open');
        items.classList.toggle('open', !isOpen);
        this.classList.toggle('open', !isOpen);
    });
}
 
// ── Delete item ───────────────────────────────────────────────
function bindDeleteBtn(btn) {
    btn.addEventListener('click', function(e) {
        e.preventDefault();       // don't trigger label's checkbox
        e.stopPropagation();
        const label = this.closest('.item-checkbox');
        const text = label.querySelector('span').textContent;
        label.style.opacity = '0';
        label.style.transform = 'translateX(20px)';
        setTimeout(() => {
            label.remove();
            updateProgress();
            saveState();
            showNotification(text + ' removed', 'success');
        }, 280);
    });
}
 
// ── Create custom item ────────────────────────────────────────
function createCustomItem(text, checked = false, save = true) {
    // Ensure custom category exists
    let customCat = document.querySelector('.custom-items-category');
    if (!customCat) {
        customCat = document.createElement('div');
        customCat.className = 'category custom-items-category';
        customCat.innerHTML = `
            <button class="category-btn open">✨ Custom Items</button>
            <div class="category-items open" id="customItems"></div>
        `;
        document.getElementById('presetCategories').insertBefore(customCat, document.getElementById('presetCategories').firstChild);
        bindCategoryBtn(customCat.querySelector('.category-btn'));
    }
 
    const customDiv = customCat.querySelector('.category-items');
    const label = document.createElement('label');
    label.className = 'item-checkbox';
    label.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''}>
        <span>${text}</span>
        <button class="delete-btn" type="button">×</button>
    `;
    label.querySelector('input').addEventListener('change', () => { updateProgress(); saveState(); });
    bindDeleteBtn(label.querySelector('.delete-btn'));
    customDiv.appendChild(label);
 
    if (save) { updateProgress(); saveState(); }
}
 
// ── Add item handler ──────────────────────────────────────────
document.getElementById('addItemBtn').addEventListener('click', addCustomItemFromInput);
document.getElementById('newItemInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addCustomItemFromInput();
});
 
function addCustomItemFromInput() {
    const input = document.getElementById('newItemInput');
    const text = input.value.trim();
 
    if (!text) { showNotification('Please enter an item', 'error'); return; }
    if (text.length < 2) { showNotification('Item must be at least 2 characters', 'error'); return; }
 
    // Duplicate check
    const existing = document.querySelectorAll('.item-checkbox span');
    for (const s of existing) {
        if (s.textContent.toLowerCase() === text.toLowerCase()) {
            showNotification('This item already exists', 'error');
            return;
        }
    }
 
    createCustomItem(text);
    input.value = '';
    showNotification(text + ' added to checklist!', 'success');
}
 
// ── Reset ─────────────────────────────────────────────────────
document.getElementById('resetBtn').addEventListener('click', function() {
    // Uncheck all checkboxes
    document.querySelectorAll('.item-checkbox input[type="checkbox"]').forEach(cb => cb.checked = false);
    // Remove custom items category entirely
    const customCat = document.querySelector('.custom-items-category');
    if (customCat) customCat.remove();
    // Clear saved state
    localStorage.removeItem('exploreease_checklist');
    updateProgress();
    showNotification('Checklist has been reset!', 'success');
});
 
// ── Download ──────────────────────────────────────────────────
document.getElementById('downloadBtn').addEventListener('click', function() {
    let txt = 'ExploreEase Trip Checklist\n========================\n';
    txt += 'Generated: ' + new Date().toLocaleString() + '\n\n';
    document.querySelectorAll('.category').forEach(cat => {
        const title = cat.querySelector('.category-btn').textContent.trim();
        txt += title + '\n' + '-'.repeat(title.length) + '\n';
        cat.querySelectorAll('.item-checkbox').forEach(item => {
            const done = item.querySelector('input').checked ? '[✓]' : '[ ]';
            txt += done + ' ' + item.querySelector('span').textContent + '\n';
        });
        txt += '\n';
    });
    const all = document.querySelectorAll('.item-checkbox input');
    const done = document.querySelectorAll('.item-checkbox input:checked');
    txt += `\nSummary: ${done.length}/${all.length} items completed\n`;
 
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
    a.download = 'trip-checklist-' + new Date().toISOString().slice(0,10) + '.txt';
    a.click();
    showNotification('Checklist downloaded!', 'success');
});
 
// ── Bootstrap ─────────────────────────────────────────────────
// Bind all preset category buttons
document.querySelectorAll('.preset-categories .category-btn').forEach(bindCategoryBtn);
 
// Bind all preset delete buttons
document.querySelectorAll('.preset-categories .delete-btn').forEach(bindDeleteBtn);
 
// Bind preset checkbox changes
document.querySelectorAll('.preset-categories .item-checkbox input').forEach(cb => {
    cb.addEventListener('change', () => { updateProgress(); saveState(); });
});
 
// Load saved state then update progress
loadState();
updateProgress();