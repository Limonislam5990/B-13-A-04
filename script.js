let interviewList = [];
let rejectedList = [];
let currentStatus = 'all';

const totalElement = document.getElementById('totalElement');
const interviewElement = document.getElementById('interviewElement');
const rejectedElement = document.getElementById('rejectedElement');

const allElementBtn = document.getElementById('all-element-btn');
const interviewElementBtn = document.getElementById('interview-element-btn');
const rejectedElementBtn = document.getElementById('rejected-element-btn');

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main');
const filteredSection = document.getElementById('filtered-section');

function calculateCount() {
    totalElement.innerText = allCardSection.children.length;
    interviewElement.innerText = interviewList.length;
    rejectedElement.innerText = rejectedList.length;
}

calculateCount();

function toggleStyle(id) {
    allElementBtn.classList.add('bg-gray-300', 'text-black');
    interviewElementBtn.classList.add('bg-gray-300', 'text-black');
    rejectedElementBtn.classList.add('bg-gray-300', 'text-black');

    allElementBtn.classList.remove('bg-blue-500', 'text-white');
    interviewElementBtn.classList.remove('bg-blue-500', 'text-white');
    rejectedElementBtn.classList.remove('bg-blue-500', 'text-white');

    const selected = document.getElementById(id);
    currentStatus = id;

    selected.classList.remove('bg-gray-300', 'text-black');
    selected.classList.add('bg-blue-500', 'text-white');

    if (id == 'interview-element-btn') {
        allCardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderInterview();
    } else if (id == 'all-element-btn') {
        allCardSection.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    } else if (id == 'rejected-element-btn') {
        allCardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderRejected();
    }
}

mainContainer.addEventListener('click', function (event) {
    // Interview Button Logic
    if (event.target.classList.contains('interview-btn')) {
        const parentNode = event.target.closest('.card');
        const Mobile = parentNode.querySelector('.Mobile').innerText;
        const react = parentNode.querySelector('.react').innerText;
        const Remot = parentNode.querySelector('.Remot').innerText;
        const build = parentNode.querySelector('.build').innerText;

        
        parentNode.querySelector('.NotApplied').innerText = 'interview';

        const cardInfo = {
            Mobile,
            react,
            Remot,
            NotApplied: 'interview', 
            build
        };

        const MobileExist = interviewList.find(item => item.Mobile == cardInfo.Mobile);
        if (!MobileExist) {
            interviewList.push(cardInfo);
        }

        rejectedList = rejectedList.filter(item => item.Mobile != cardInfo.Mobile);
        calculateCount();
        
        
        if (currentStatus === 'interview-element-btn') renderInterview();
    } 
    
    // Rejected Button Logic
    else if (event.target.classList.contains('rejected-btn')) {
        const parentNode = event.target.closest('.card');
        const Mobile = parentNode.querySelector('.Mobile').innerText;
        const react = parentNode.querySelector('.react').innerText;
        const Remot = parentNode.querySelector('.Remot').innerText;
        const build = parentNode.querySelector('.build').innerText;

        parentNode.querySelector('.NotApplied').innerText = 'rejected';

        const cardInfo = {
            Mobile,
            react,
            Remot,
            NotApplied: 'rejected',
            build
        };

        const MobileExist = rejectedList.find(item => item.Mobile == cardInfo.Mobile);
        if (!MobileExist) {
            rejectedList.push(cardInfo);
        }

        interviewList = interviewList.filter(item => item.Mobile != cardInfo.Mobile);
        calculateCount();

        if (currentStatus === 'rejected-element-btn') renderRejected();
        if (currentStatus === 'interview-element-btn') renderInterview();
    }
});

function renderInterview() {
    filteredSection.innerHTML = '';
    interviewList.forEach(interview => {
        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8 mb-4';
        div.innerHTML = `
            <div class="space-y-6">
                <div>
                    <p class="Mobile text-2xl font-bold">${interview.Mobile}</p>
                    <p class="react">${interview.react}</p>
                    <p class="Remot text-gray-600">${interview.Remot}</p>
                </div>
                <div class="flex gap-5">
                    <p class="NotApplied bg-green-100 px-3 py-1.5 border border-green-500 rounded">${interview.NotApplied}</p>
                </div>
                <p class="build text-sm text-gray-500">${interview.build}</p>
                <div class="flex gap-5">
                    <button class="interview-btn border-2 border-emerald-500 text-emerald-500 px-4 py-1 rounded">interview</button>
                    <button class="rejected-btn border-2 border-red-500 text-red-500 px-4 py-1 rounded">Rejected</button>
                </div>
            </div>
            <button class="delete-btn bg-red-100 text-red-600 h-fit px-3 py-1 rounded">Delete</button>
        `;
        filteredSection.appendChild(div);
    });
}

function renderRejected() {
    filteredSection.innerHTML = '';
    rejectedList.forEach(reject => {
        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8 mb-4';
        div.innerHTML = `
            <div class="space-y-6">
                <div>
                    <p class="Mobile text-2xl font-bold">${reject.Mobile}</p>
                    <p class="react">${reject.react}</p>
                    <p class="Remot text-gray-600">${reject.Remot}</p>
                </div>
                <div class="flex gap-5">
                    <p class="NotApplied bg-red-100 px-3 py-1.5 border border-red-500 rounded">${reject.NotApplied}</p>
                </div>
                <p class="build text-sm text-gray-500">${reject.build}</p>
                <div class="flex gap-5">
                    <button class="interview-btn border-2 border-emerald-500 text-emerald-500 px-4 py-1 rounded">interview</button>
                    <button class="rejected-btn border-2 border-red-500 text-red-500 px-4 py-1 rounded">Rejected</button>
                </div>
            </div>
            <button class="delete-btn bg-red-100 text-red-600 h-fit px-3 py-1 rounded">Delete</button>
        `;
        filteredSection.appendChild(div);
    });
}