package com.example.confdetect

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity

external fun isConfidential(input: String?, fieldName: String?): Boolean

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        val edit = findViewById<EditText>(R.id.editText)
        val btn = findViewById<Button>(R.id.button)
        btn.setOnClickListener {
            val text = edit.text.toString()
            if (isConfidential(text, "password")) {
                AlertDialog.Builder(this)
                    .setMessage("Secret detected")
                    .setPositiveButton("OK", null)
                    .show()
            }
        }
    }

    companion object {
        init {
            System.loadLibrary("confdetect")
        }
    }
}
