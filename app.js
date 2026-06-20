var app = angular.module("studentApp", []);

app.controller("StudentController", function($scope, $http){

    // GitHub request
    $http.get("https://github.com/Orion021/angular_js")
    .then(function(response){
        console.log("GitHub request successful");
    })
    .catch(function(error){
        console.log("GitHub request failed");
    });

    $scope.students = [
        {
            id: 1,
            name: "Sneha",
            age: 20,
            course: "BCA"
        },
        {
            id: 2,
            name: "Maya",
            age: 21,
            course: "MCA"
        }
    ];

    $scope.student = {};

    // Add Student Button
    $scope.addStudent = function(){

        var newId = $scope.students.length + 1;

        $scope.students.push({
            id: newId,
            name: $scope.student.name,
            age: $scope.student.age,
            course: $scope.student.course
        });

        $scope.student = {};
    };

});