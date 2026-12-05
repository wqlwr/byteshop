// Данные магазина ByteShop для консольной программы на Go.
// Повторяют объект product и справочник categories из js/data.js.

package main

// Product — товар магазина (аналог элемента массива products в js/data.js).
type Product struct {
	ID              int     // число целое
	Title           string  // строка
	Category        string  // строка
	Price           float64 // число дробное
	DiscountPercent float64 // число дробное
	Rating          float64 // число дробное
	IsAvailable     bool    // логическое значение
}

// product — объект товара для проверки функций из практической работы №15.
// Аналог const product в конце js/data.js.
var product = Product{
	ID:              4,
	Title:           "RTX 5070 Ti 16 GB",
	Category:        "gpu",
	Price:           99990,
	DiscountPercent: 10,
	Rating:          4.8,
	IsAvailable:     true,
}

// categories — справочник категорий товаров.
// Аналог const categories в js/data.js.
var categories = map[string]string{
	"cpu": "Процессоры",
	"gpu": "Видеокарты",
	"mb":  "Материнские платы",
	"ram": "Оперативная память",
	"ssd": "Накопители",
	"psu": "Блоки питания",
}
