package com.scanly.backend.controller;

import com.scanly.backend.entity.Document;
import com.scanly.backend.entity.Invoice;
import com.scanly.backend.entity.User;
import com.scanly.backend.entity.enums.AuditAction;
import com.scanly.backend.repository.AuditLogRepository;
import com.scanly.backend.repository.InvoiceRepository;
import com.scanly.backend.service.AuditService;
import com.scanly.backend.service.DocumentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoMoreInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DocumentDetailControllerTest {

    @Mock
    private DocumentService documentService;
    @Mock
    private InvoiceRepository invoiceRepository;
    @Mock
    private AuditLogRepository auditLogRepository;
    @Mock
    private AuditService auditService;

    private DocumentDetailController controller;

    @BeforeEach
    void setUp() {
        controller = new DocumentDetailController(documentService, invoiceRepository, auditLogRepository, auditService);
    }

    @Test
    void updateInvoiceAuditsOnlyChangedFields() {
        UUID documentId = UUID.randomUUID();
        User user = new User();
        Document document = new Document();
        Invoice existing = Invoice.builder()
            .document(document)
            .invoiceNumber("INV-100")
            .vendorName("Acme")
            .totalAmount(new BigDecimal("100.00"))
            .lineItems(new ArrayList<>())
            .build();
        Invoice updated = Invoice.builder()
            .invoiceNumber("INV-200")
            .vendorName("Acme")
            .totalAmount(new BigDecimal("125.00"))
            .lineItems(List.of())
            .build();

        when(documentService.getDocumentById(documentId, user)).thenReturn(Optional.of(document));
        when(invoiceRepository.findByDocumentId(documentId)).thenReturn(Optional.of(existing));
        when(invoiceRepository.save(existing)).thenReturn(existing);

        var response = controller.updateInvoice(documentId, updated, user);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(auditService).recordInvoice(existing, user, AuditAction.EDIT, "invoiceNumber", "INV-100", "INV-200");
        verify(auditService).recordInvoice(existing, user, AuditAction.EDIT, "totalAmount", "100.00", "125.00");
        verifyNoMoreInteractions(auditService);
    }

    @Test
    void updateInvoiceDoesNotAuditAmountScaleOnlyChanges() {
        UUID documentId = UUID.randomUUID();
        User user = new User();
        Document document = new Document();
        Invoice existing = Invoice.builder()
            .document(document)
            .totalAmount(new BigDecimal("100.0"))
            .lineItems(new ArrayList<>())
            .build();
        Invoice updated = Invoice.builder()
            .totalAmount(new BigDecimal("100.00"))
            .lineItems(List.of())
            .build();

        when(documentService.getDocumentById(documentId, user)).thenReturn(Optional.of(document));
        when(invoiceRepository.findByDocumentId(documentId)).thenReturn(Optional.of(existing));
        when(invoiceRepository.save(existing)).thenReturn(existing);

        var response = controller.updateInvoice(documentId, updated, user);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verifyNoMoreInteractions(auditService);
    }
}