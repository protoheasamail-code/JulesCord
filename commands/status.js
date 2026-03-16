const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports my current build progress.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: "I couldn't find my memory file (`AGENTS.md`). Has it been deleted?!", ephemeral: true });
            }

            let fileContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord embed descriptions have a strict 4096 character limit.
            // We'll wrap the content in a markdown code block (8 chars: "```md\n\n```").
            // If we need to truncate, we add a message like "\n...[truncated]" (15 chars).
            // Let's use a safe maximum length of 4000 to leave plenty of room.
            const maxContentLength = 4000;
            let displayContent = fileContent;

            if (displayContent.length > maxContentLength) {
                displayContent = displayContent.substring(0, maxContentLength) + '\n...[content truncated due to Discord limits]';
            }

            const embed = {
                color: 0x00ff00, // Green for status
                title: 'Jules Build Status',
                description: `Here is a peek into my brain (\`AGENTS.md\`):\n\n\`\`\`md\n${displayContent}\n\`\`\``,
                footer: {
                    text: 'Self-diagnostics complete. I am doing great.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to read my memory, but got a headache (an error occurred).', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to read my memory, but got a headache (an error occurred).', ephemeral: true });
            }
        }
    },
};