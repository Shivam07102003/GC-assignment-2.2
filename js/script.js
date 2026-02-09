const init = () => {
    const form = document.getElementById('empForm');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const s = e.target;
        console.log("ID:", s.id.value);
        console.log("Name:", s.name.value);
        console.log("Extension:", s.ext.value);
        console.log("Email:", s.email.value);
        console.log("Department:", s.department.value);
    });
}
window.addEventListener('load', init);