import { parseCsvBuffer } from "../services/csv.service.js";
import { mapRowsToCRM } from "../services/ai.service.js";
export async function previewCsv(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "CSV file is required" });
        }
        const rows = parseCsvBuffer(req.file.buffer);
        return res.status(200).json({
            columns: rows.length > 0 ? Object.keys(rows[0]) : [],
            rows,
            preview: rows.slice(0, 10)
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error instanceof Error ? error.message : "Failed to parse CSV"
        });
    }
}
export async function confirmImport(req, res) {
    try {
        const { rows } = req.body;
        if (!rows || !Array.isArray(rows)) {
            return res.status(400).json({ message: "Rows are required" });
        }
        const leads = mapRowsToCRM(rows);
        return res.status(200).json({
            success: true,
            total: leads.length,
            leads
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error instanceof Error ? error.message : "Import failed"
        });
    }
}
