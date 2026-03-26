let url = "https://apicorecruddepartagm.azurewebsites.net/";

function getDepartamentoAsync(callBack) {
    let request = "api/Departamento";
    $.ajax({
        url: url + request,
        type: 'GET',
        dataType: 'json',
        success: function (data) {
            console.log("Leyendo...");
            callBack(data);
        }
    });
}

function convertDeptToJson(id, nombre, localidad) {
    let dept = {
        idDepartamento: id,
        nombre: nombre,
        localidad: localidad
    }
    return JSON.stringify(dept);
}

function createDepartamentoAsync(id, nombre, localidad, callBack) {
    var json = convertDeptToJson(id, nombre, localidad);

    let request = "api/Departamento";
    $.ajax({
        url: url + request,
        type: 'POST',
        contentType: 'application/json',
        data: json,
        success: function () {
            console.log("Creando...");
            callBack();
        }
    });
}

function updateDepartamentoAsync(id, nombre, localidad, callBack) {
    var json = convertDeptToJson(id, nombre, localidad);

    let request = "api/Departamento";
    $.ajax({
        url: url + request,
        type: 'PUT',
        contentType: 'application/json',
        data: json,
        success: function () {
            console.log("Modificando...");
            callBack();
        }
    });
}

function deleteDepartamentoAsync(id, callBack) {
    let request = "api/Departamento/" + id;
    $.ajax({
        url: url + request,
        type: 'DELETE',
        success: function () {
            console.log("Eliminando...");
            callBack();
        }
    });
}