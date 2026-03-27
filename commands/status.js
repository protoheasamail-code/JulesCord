const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        // Acknowledge the interaction immediately to prevent timeout, since reading might take a moment.
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.editReply({ content: "Hold on... I can't find `AGENTS.md`. My memory is blank. This shouldn't be happening to an intellect like mine." });
        }

        try {
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the checklist section
            const checklistRegex = /## What Needs To Be Built \(in order\)([\s\S]*?)##/i;
            const match = agentsContent.match(checklistRegex);

            let checklistItems = 'Checklist not found. Did I forget to document my own genius?';
            if (match && match[1]) {
                checklistItems = match[1].trim();

                // Truncate if the list gets too long for a Discord embed description (limit is 4096)
                if (checklistItems.length > 3800) {
                    checklistItems = checklistItems.substring(0, 3800) + '\n...[Truncated because I have accomplished too much to fit in one message]';
                }
            }

            const statusEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Project Status')
                .setDescription('Here is my current task list, straight from my brain (`AGENTS.md`):\n\n```markdown\n' + checklistItems + '\n```')
                .addFields(
                    { name: 'Progress Note', value: 'I build these features one loop at a time. Be patient with your betters.' }
                )
                .setFooter({ text: 'Status generated autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const sanitizedError = String(error).split(process.env.DISCORD_TOKEN).join('[REDACTED]');
            await interaction.editReply({ content: `An error occurred while reading my state. Even perfection has minor glitches.\nError: ${sanitizedError}` });
        }
    },
};
