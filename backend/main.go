// Консольная программа ByteShop.
// Повторяет на Go логику расчёта товара из js/main.js и выводит результат в терминал.

package main

import (
	"fmt"
	"html/template"
	"math"
	"os"
	"strconv"
	"strings"
	"text/tabwriter"
)

// ===============================
// Константа и изменяемая переменная магазина
// ===============================

// Название магазина — аналог const из JavaScript: значение не меняется.
const shopName = "ByteShop"

// Счётчик корзины — аналог let: значение можно менять.
var cartCount = 0

// ===============================
// Функции из практической работы №15
// ===============================

// isFiniteNumber проверяет, что число не NaN и не бесконечность.
// Аналог Number.isFinite() из JavaScript.
func isFiniteNumber(value float64) bool {
	return !math.IsNaN(value) && !math.IsInf(value, 0)
}

// formatPrice форматирует цену: пробелы между разрядами тысяч и символ ₽.
// Аналог formatPrice() из js/main.js.
func formatPrice(price float64) string {
	// Проверяем, что цена является корректным числом.
	if !isFiniteNumber(price) || price < 0 {
		return "0 ₽"
	}

	// Разделяем целую и дробную части числа.
	rawPrice := strconv.FormatFloat(price, 'f', -1, 64)
	integerPart, fractionPart, hasFraction := strings.Cut(rawPrice, ".")

	// Вставляем пробел перед каждой группой из трёх цифр.
	var builder strings.Builder
	digitCount := len(integerPart)

	for index, digit := range integerPart {
		if index > 0 && (digitCount-index)%3 == 0 {
			builder.WriteByte(' ')
		}

		builder.WriteRune(digit)
	}

	// Дробную часть выводим через запятую, как в русской локали.
	if hasFraction == true && fractionPart != "" {
		builder.WriteString(",")
		builder.WriteString(fractionPart)
	}

	return builder.String() + " ₽"
}

// calculateDiscount считает размер скидки в деньгах.
// Аналог calculateDiscount() из js/main.js.
func calculateDiscount(price, discountPercent float64) float64 {
	// Проверяем оба числа: при некорректном значении скидки нет.
	if !isFiniteNumber(price) || !isFiniteNumber(discountPercent) {
		return 0
	}

	// Арифметические операторы: умножение и деление.
	return price * discountPercent / 100
}

// calculateFinalPrice считает итоговую цену после скидки.
// Аналог calculateFinalPrice() из js/main.js.
func calculateFinalPrice(price, discountPercent float64) float64 {
	discountValue := calculateDiscount(price, discountPercent)
	finalPrice := price - discountValue

	// Цену без скидки оставляем как есть, только округляем до рубля.
	if !(discountValue > 0) {
		return math.Round(finalPrice)
	}

	// Цену со скидкой округляем до 10 ₽, чтобы не было сумм вида 89 991 ₽.
	return math.Round(finalPrice/10) * 10
}

// getProductStatus определяет статус товара.
// Аналог getProductStatus() из js/main.js.
func getProductStatus(p Product) string {
	// Логический оператор && и операторы сравнения.
	if p.IsAvailable == true && p.Price > 0 {
		return "В наличии"
	}

	return "Нет в наличии"
}

// createProductSummary собирает краткое описание товара.
// Аналог createProductSummary() из js/main.js.
func createProductSummary(p Product) string {
	finalPrice := calculateFinalPrice(p.Price, p.DiscountPercent)
	status := getProductStatus(p)

	// Оператор сравнения: есть ли скидка.
	hasDiscount := p.DiscountPercent > 0

	summary := p.Title + ": " + formatPrice(finalPrice) + ". Статус: " + status + "."

	if hasDiscount {
		percent := strconv.FormatFloat(p.DiscountPercent, 'f', -1, 64)
		summary += " Скидка: " + percent + "%."
	}

	return summary
}

// ===============================
// Проверка объекта товара и вывод в терминал
// ===============================

// main повторяет вывод из js/main.js, но в терминале.
func main() {
	// Сообщение о запуске и имя магазина.
	fmt.Println("Консольная программа", shopName)
	fmt.Println("Файл main.go запущен")

	// Счётчик корзины: видно, что var можно менять, а const — нет.
	fmt.Println("Товаров в корзине до добавления:", cartCount)
	cartCount = cartCount + 1
	fmt.Println("Товаров в корзине после добавления:", cartCount)

	// Объект товара целиком.
	fmt.Println("\nОбъект товара из data.go:")
	fmt.Printf("%+v\n", product)

	// Таблица свойств: поле, значение, тип.
	fmt.Println("\nСвойства товара:")
	writer := tabwriter.NewWriter(os.Stdout, 0, 0, 2, ' ', 0)

	fmt.Fprintln(writer, "Поле\tЗначение\tТип")
	fmt.Fprintf(writer, "ID\t%d\t%T\n", product.ID, product.ID)
	fmt.Fprintf(writer, "Title\t%s\t%T\n", product.Title, product.Title)
	fmt.Fprintf(writer, "Category\t%s\t%T\n", product.Category, product.Category)
	fmt.Fprintf(writer, "Price\t%.0f\t%T\n", product.Price, product.Price)
	fmt.Fprintf(writer, "DiscountPercent\t%.0f\t%T\n", product.DiscountPercent, product.DiscountPercent)
	fmt.Fprintf(writer, "Rating\t%.1f\t%T\n", product.Rating, product.Rating)
	fmt.Fprintf(writer, "IsAvailable\t%t\t%T\n", product.IsAvailable, product.IsAvailable)
	writer.Flush()

	// Название категории из справочника categories.
	fmt.Println("\nКатегория:", categories[product.Category])

	// По одной строке на результат каждой из пяти функций.
	fmt.Println("\nРезультаты функций:")
	fmt.Println("Цена:", formatPrice(product.Price))
	fmt.Println("Скидка:", formatPrice(calculateDiscount(product.Price, product.DiscountPercent)))
	fmt.Println("Итоговая цена:", formatPrice(calculateFinalPrice(product.Price, product.DiscountPercent)))
	fmt.Println("Статус:", getProductStatus(product))
	fmt.Println("Краткое описание:", createProductSummary(product))

	// Проверочные случаи: обе ветки условий.
	fmt.Println("\nПроверка обеих веток условий:")

	productWithoutDiscount := product
	productWithoutDiscount.DiscountPercent = 0
	fmt.Println("Товар без скидки:", createProductSummary(productWithoutDiscount))

	productNotAvailable := product
	productNotAvailable.IsAvailable = false
	fmt.Println("Товар не в наличии:", createProductSummary(productNotAvailable))

	// Демонстрация безопасного вывода пользовательской строки.
	fmt.Println("\nВывод пользовательской строки:")

	payload := `<img src=x onerror=alert(1)>`

	// Небезопасно — аналог innerHTML: строку склеиваем вручную,
	// поэтому тег попадёт в HTML как есть.
	unsafeHTML := "<p>" + payload + "</p>"
	fmt.Println("innerHTML (небезопасно):", unsafeHTML)

	// Безопасно — аналог textContent: html/template экранирует символы.
	safeTemplate := template.Must(template.New("safe").Parse("<p>{{.}}</p>"))
	fmt.Print("textContent (безопасно): ")

	if err := safeTemplate.Execute(os.Stdout, payload); err != nil {
		fmt.Println("ошибка шаблона:", err)
	}

	fmt.Println()
}
