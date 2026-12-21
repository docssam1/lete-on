import Foundation
import PDFKit

let directory = URL(fileURLWithPath: CommandLine.arguments[1], isDirectory: true)
let coverDirectory = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
let studentCore = [(4, 28), (29, 50), (51, 72), (73, 94), (95, 119)]
let studentWorkbook = [(4, 25), (26, 44), (45, 63), (64, 82), (83, 104)]
let teacherCore = [(2, 5), (6, 9), (10, 13), (14, 17), (18, 21)]
let teacherWorkbook = [(2, 8), (9, 14), (15, 20), (21, 26), (27, 33)]
let challengeUnits = [(3, 9), (11, 16), (18, 23), (25, 30), (32, 38)]
let locales = ["ko", "en", "zh-sg"]

func load(_ name: String, in folder: URL = directory) -> PDFDocument {
    let url = folder.appendingPathComponent(name)
    guard let pdf = PDFDocument(url: url) else { fatalError("Cannot open \(url.path)") }
    return pdf
}

func append(_ source: PDFDocument, pages: ClosedRange<Int>, into target: PDFDocument, file: String) {
    guard pages.lowerBound >= 1, pages.upperBound <= source.pageCount else {
        fatalError("Page range \(pages) outside \(file) (\(source.pageCount) pages)")
    }
    for number in pages {
        guard let page = source.page(at: number - 1), let copy = page.copy() as? PDFPage else {
            fatalError("Cannot copy page \(number) from \(file)")
        }
        target.insert(copy, at: target.pageCount)
    }
}

func build(locale: String, teacher: Bool) {
    let label = teacher ? "teacher" : "student"
    let suffix = "\(locale)-\(label)"
    let coreName = "algebra1-\(locale)-\(teacher ? "answer-key" : "student").pdf"
    let workbookName = "algebra1-homework-\(locale)-\(teacher ? "answer-key" : "student").pdf"
    let challengeName = "algebra1-challenge-\(locale)-\(teacher ? "teacher" : "student").pdf"
    let core = load(coreName)
    let workbook = load(workbookName)
    let challenge = load(challengeName)
    let coverLocale = locale == "zh-sg" ? "zh-Hans" : locale
    let coverName = "algebra1-integrated-cover-\(coverLocale)-\(label).pdf"
    let cover = load(coverName, in: coverDirectory)
    let integrated = PDFDocument()
    append(cover, pages: 1...1, into: integrated, file: coverName)

    if teacher {
        for unit in 0..<5 {
            append(core, pages: teacherCore[unit].0...teacherCore[unit].1, into: integrated, file: coreName)
            append(workbook, pages: teacherWorkbook[unit].0...teacherWorkbook[unit].1, into: integrated, file: workbookName)
            append(challenge, pages: challengeUnits[unit].0...challengeUnits[unit].1, into: integrated, file: challengeName)
        }
    } else {
        append(core, pages: 2...3, into: integrated, file: coreName)
        for unit in 0..<5 {
            append(core, pages: studentCore[unit].0...studentCore[unit].1, into: integrated, file: coreName)
            append(workbook, pages: studentWorkbook[unit].0...studentWorkbook[unit].1, into: integrated, file: workbookName)
            append(challenge, pages: challengeUnits[unit].0...challengeUnits[unit].1, into: integrated, file: challengeName)
        }
    }

    let expected = teacher ? 85 : 252
    guard integrated.pageCount == expected else { fatalError("\(suffix): expected \(expected) pages, got \(integrated.pageCount)") }
    for index in 0..<integrated.pageCount {
        guard let page = integrated.page(at: index) else { fatalError("Missing page \(index + 1) in \(suffix)") }
        let bounds = page.bounds(for: .mediaBox)
        guard abs(bounds.width - 595.28) < 1.5, abs(bounds.height - 841.89) < 1.5 else {
            fatalError("Non-A4 page \(index + 1) in \(suffix): \(bounds.width) × \(bounds.height)")
        }
    }
    let outputName = "algebra1-integrated-\(suffix).pdf"
    let outputURL = directory.appendingPathComponent(outputName)
    guard integrated.write(to: outputURL) else { fatalError("Cannot write \(outputURL.path)") }
    print("\(outputName) · \(integrated.pageCount) A4 pages · \((try? outputURL.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0) bytes")
}

for locale in locales {
    build(locale: locale, teacher: false)
    build(locale: locale, teacher: true)
}
