const http = require("http");
const { v4 } = require("uuid");
const { readData, writeData } = require("./fileSystem/file-manager");
const { json } = require("stream/consumers");
const { log } = require("console");
const option = {
  "Content-Type": "application/json",
  "Acces-Control-Allow-Origin": "*",
};

const app = http.createServer((req, res) => {
  const reqId = req.url.split("/")[2];
  ///////////////  students ////////////
  //GET
  if (req.method === "GET" && req.url === "/get_all_students") {
    const students = readData("student.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(students));
  }

  //GETONE
  if (req.method === "GET" && req.url === "/get_one_student/" + reqId) {
    const students = readData("student.json");

    const foundedStudent = students.find((item) => item.id === reqId);

    if (!foundedStudent) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Student not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(students));
  }
  //POST
  if (req.method === "POST" && req.url === "/add_student") {
    req.on("data", (chunk) => {
      const { name, age } = JSON.parse(chunk);

      const fileData = readData("student.json");

      fileData.push({
        id: v4(),
        name,
        age,
      });

      writeData("student.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new student",
        }),
      );
    });
  }

  //PUT
  if (req.method === "PUT" && req.url === "/update_student/" + reqId) {
    req.on("data", (chunk) => {
      const { name, age } = JSON.parse(chunk);

      const fileData = readData("students.json");
      const foundedStudent = fileData.find((student) => student.id === reqId);

      if (!foundedStudent) {
        res.writeHead(404, option);
        res.end(
          JSON.stringify({
            message: "Student not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          ((item.name = name ? name : item.name),
            (item.age = age ? age : item.age));
        }
      });

      writeData("student.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated student",
        }),
      );
    });
  }

  //Delete
  if (req.method === "DELETE" && req.url === "/delete_student/" + reqId) {
    const student = readData("student.json");

    const foundedStudent = studen.find((item) => item.id == reqId);

    if (!foundedStudent) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Student not found",
        }),
      );
    }

    student.forEach((item, index) => {
      if (item.id === reqId) {
        student.splice(index, 1);
      }
    });

    writeData("student.json", students);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Student deleted successfully",
      }),
    );
  }
    ///////////////  Cars ////////////
  //GET
  if (req.method === "GET" && req.url === "/get_all_cars") {
    const cars = readData("cars.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(cars));
  }

  //GETONE
  if (req.method === "GET" && req.url === "/get_one_car/" + reqId) {
    const cars = readData("cars.json");

    const foundedCars = cars.find((item) => item.id === reqId);

    if (!foundedCars) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Cars not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(cars));
  }
  //POST
  if (req.method === "POST" && req.url === "/add_cars") {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("cars.json");

      fileData.push({
        id: v4(),
        name,
        price,
      });

      writeData("cars.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new car",
        }),
      );
    });
  }

  //PUT
  if (req.method === "PUT" && req.url === "/update_car/" + reqId) {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("cars.json");
      const foundedCars = fileData.find((car) => car.id === reqId);

      if (!foundedCars) {
        res.writeHead(404, option);
        res.end(
          JSON.stringify({
            message: "Cars not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          ((item.name = name ? name : item.name),
            (item.price = price ? price : item.price));
        }
      });

      writeData("cars.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated car",
        }),
      );
    });
  }

  //Delete
  if (req.method === "DELETE" && req.url === "/delete_car/" + reqId) {
    const cars = readData("cars.json");

    const foundedCars = cars.find((item) => item.id == reqId);

    if (!foundedCars) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Cars not found",
        }),
      );
    }

    cars.forEach((item, index) => {
      if (item.id === reqId) {
        cars.splice(index, 1);
      }
    });

    writeData("cars.json", cars);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Cars deleted successfully",
      }),
    );
  }

      ///////////////  Flowers ////////////
  //GET
  if (req.method === "GET" && req.url === "/get_all_flowers") {
    const flowers = readData("flowers.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(flowers));
  }

  //GETONE
  if (req.method === "GET" && req.url === "/get_one_flower/" + reqId) {
    const flowers = readData("flowers.json");

    const foundedFlowers = flowers.find((item) => item.id === reqId);

    if (!foundedFlowers) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Flowers not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(flowers));
  }
  //POST
  if (req.method === "POST" && req.url === "/add_flower") {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("flowers.json");

      fileData.push({
        id: v4(),
        name,
        price,
      });

      writeData("flowers.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new flowers",
        }),
      );
    });
  }

  //PUT
  if (req.method === "PUT" && req.url === "/update_flower/" + reqId) {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("flowers.json");
      const foundedFlowers = fileData.find((flower) => flower.id === reqId);

      if (!foundedFlowers) {
        res.writeHead(404, option);
        res.end(
          JSON.stringify({
            message: "Flowers not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          ((item.name = name ? name : item.name),
            (item.price = price ? price : item.price));
        }
      });

      writeData("flowers.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated Flower",
        }),
      );
    });
  }

  //Delete
  if (req.method === "DELETE" && req.url === "/delete_flower/" + reqId) {
    const flowers = readData("flowers.json");

    const foundedFlowers = flowers.find((item) => item.id == reqId);

    if (!foundedFlowers) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Flowers not found",
        }),
      );
    }

    flowers.forEach((item, index) => {
      if (item.id === reqId) {
        flowers.splice(index, 1);
      }
    });

    writeData("flowers.json", flowers);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Flowers deleted successfully",
      }),
    );
  }

        ///////////////  Fruits ////////////
  //GET
  if (req.method === "GET" && req.url === "/get_all_fruits") {
    const fruits = readData("fruits.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(fruits));
  }

  //GETONE
  if (req.method === "GET" && req.url === "/get_one_fruit/" + reqId) {
    const fruits = readData("fruits.json");

    const foundedFruit = fruits.find((item) => item.id === reqId);

    if (!foundedFruit) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Fruit not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(fruits));
  }
  //POST
  if (req.method === "POST" && req.url === "/add_fruit") {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("fruits.json");

      fileData.push({
        id: v4(),
        name,
        price,
      });

      writeData("fruits.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new fruits",
        }),
      );
    });
  }

  //PUT
  if (req.method === "PUT" && req.url === "/update_fruit" + reqId) {
    req.on("data", (chunk) => {
      const { name, price } = JSON.parse(chunk);

      const fileData = readData("fruits.json");
      const foundedFruit = fileData.find((fruits) => fruits.id === reqId);

      if (!foundedFruit) {
        res.writeHead(404, option);
        res.end(
          JSON.stringify({
            message: "Fruit not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          ((item.name = name ? name : item.name),
            (item.price = price ? price : item.price));
        }
      });

      writeData("fruits.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated fruit",
        }),
      );
    });
  }

  //Delete
  if (req.method === "DELETE" && req.url === "/delete_fruit/" + reqId) {
    const fruits = readData("fruits.json");

    const foundedFruit = fruits.find((item) => item.id == reqId);

    if (!foundedFruit) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Fruits not found",
        }),
      );
    }

    fruits.forEach((item, index) => {
      if (item.id === reqId) {
        fruits.splice(index, 1);
      }
    });

    writeData("fruits.json", fruits);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Fruits deleted successfully",
      }),
    );
  }


          ///////////////  Teachers ////////////
  //GET
  if (req.method === "GET" && req.url === "/get_all_teachers") {
    const teachers = readData("teachers.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(teachers));
  }

  //GETONE
  if (req.method === "GET" && req.url === "/get_one_teacher/" + reqId) {
    const teachers = readData("teachers.json");

    const foundedTeacher = teachers.find((item) => item.id === reqId);

    if (!foundedTeacher) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Teacher not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(teachers));
  }
  //POST
  if (req.method === "POST" && req.url === "/add_teacher") {
    req.on("data", (chunk) => {
      const { name, age } = JSON.parse(chunk);

      const fileData = readData("teachers.json");

      fileData.push({
        id: v4(),
        name,
        age,
      });

      writeData("teachers.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new teacher",
        }),
      );
    });
  }

  //PUT
  if (req.method === "PUT" && req.url === "/update_teacher" + reqId) {
    req.on("data", (chunk) => {
      const { name, age } = JSON.parse(chunk);

      const fileData = readData("teachers.json");
      const foundedTeacher = fileData.find((teachers) => teachers.id === reqId);

      if (!foundedTeacher) {
        res.writeHead(404, option);
        res.end(
          JSON.stringify({
            message: "Teacher not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          ((item.name = name ? name : item.name),
            (item.age = age ? age : item.age));
        }
      });

      writeData("teachers.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated teacher",
        }),
      );
    });
  }

  //Delete
  if (req.method === "DELETE" && req.url === "/delete_teacher/" + reqId) {
    const teachers = readData("teachers.json");

    const foundedTeacher = teachers.find((item) => item.id == reqId);

    if (!foundedTeacher) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Teacher not found",
        }),
      );
    }

    fruits.forEach((item, index) => {
      if (item.id === reqId) {
        teachers.splice(index, 1);
      }
    });

    writeData("teachers.json", teachers);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Teacher deleted successfully",
      }),
    );
  }





});

app.listen(3000, () => {
  console.log("ishladi");
});
