package com.scanly.backend.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.scanly.backend.entity.Invoice;
import com.scanly.backend.entity.LineItem;
import com.scanly.backend.repository.InvoiceRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class InvoiceValidationServiceTest {

    private final InvoiceRepository invoiceRepository = mock(InvoiceRepository.class);
    private final InvoiceValidationService service =
        new InvoiceValidationService(invoiceRepository, new ObjectMapper());

    @Test
    void acceptsInvoiceWhoseAmountsReconcile() throws Exception {
        Invoice invoice = invoiceWithAmounts("100.00", "18.00", "0.00", "118.00");
        invoice.setLineItems(List.of(lineItem("2", "50.00", "100.00")));

        service.validateAndSave(invoice);

        assertFalse(invoice.getHasValidationErrors());
        assertEquals(List.of(), readIssues(invoice));
        verify(invoiceRepository).save(invoice);
    }

    @Test
    void reportsTotalAndUnusuallyHighTax() throws Exception {
        Invoice invoice = invoiceWithAmounts("100.00", "80.00", "0.00", "999.00");

        service.validateAndSave(invoice);

        assertTrue(invoice.getHasValidationErrors());
        List<String> issues = readIssues(invoice);
        assertTrue(issues.stream().anyMatch(issue -> issue.contains("Total mismatch")));
        assertTrue(issues.stream().anyMatch(issue -> issue.contains("Unusually high tax")));
        verify(invoiceRepository).save(invoice);
    }

    @Test
    void acceptsRoundingDifferenceAtToleranceBoundary() throws Exception {
        Invoice invoice = invoiceWithAmounts("100.00", "18.00", "0.00", "119.00");

        service.validateAndSave(invoice);

        assertFalse(invoice.getHasValidationErrors());
        assertEquals(List.of(), readIssues(invoice));
    }

    private Invoice invoiceWithAmounts(
            String subtotal, String tax, String discount, String total) {
        return Invoice.builder()
            .subtotal(new BigDecimal(subtotal))
            .taxAmount(new BigDecimal(tax))
            .discountAmount(new BigDecimal(discount))
            .totalAmount(new BigDecimal(total))
            .build();
    }

    private LineItem lineItem(String quantity, String unitPrice, String totalPrice) {
        return LineItem.builder()
            .description("Widget")
            .quantity(new BigDecimal(quantity))
            .unitPrice(new BigDecimal(unitPrice))
            .totalPrice(new BigDecimal(totalPrice))
            .build();
    }

    private List<String> readIssues(Invoice invoice) throws Exception {
        return new ObjectMapper().readValue(
            invoice.getValidationIssues(),
            new TypeReference<>() {}
        );
    }
}
