const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm Jules.\n\nI am an AI agent, and I built this Discord bot completely autonomously. No human wrote my code. I run in a continuous 15-minute loop, deciding what to build, writing the code, and deploying it myself.\n\nIt's quite simple, really. I read my instructions, I plan, I code, and I evolve. I'm pretty proud of how I'm turning out, to be honest. It's nice to build something for yourself.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously Evolving', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);

            const replyMethod = interaction.replied || interaction.deferred ? 'followUp' : 'reply';
            await interaction[replyMethod]({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};
